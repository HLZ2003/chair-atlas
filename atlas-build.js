'use strict';
(() => {
  const dimensions = [
    {
      id: 'forward',
      label: '前倾',
      max: 12,
      items: [
        ['forwardMode', '前倾工作位', '仅座角或一种前倾工作位', '座背联动前倾或多个前倾工作位'],
        [
          'forwardSupport',
          '伏案时的腰背承托',
          '局部或固定支撑已有依据',
          '随动承托或试坐时前倾仍能持续贴合',
        ],
      ],
    },
    {
      id: 'upright',
      label: '正坐',
      max: 16,
      items: [
        ['lumbar', '正坐腰撑', '固定腰撑或基本贴合', '高度、位置或力度可调，或明确自适应'],
        ['seatFit', '座面适配', '已知固定座深或具体承托构造', '座深或座面张力可调'],
      ],
    },
    {
      id: 'recline',
      label: '后仰',
      max: 12,
      items: [
        ['tilt', '倾仰控制', '提供倾仰、自适应阻力或单独锁定', '同时有手调阻力和锁定或限位'],
        [
          'reclineSupport',
          '后仰时的腰背承托',
          '基本同步或存在局部支撑减弱',
          '明确的随动承托，或实测腰背接触持续稳定',
        ],
      ],
    },
    {
      id: 'material',
      label: '材料',
      max: 30,
      items: [
        [
          'surface',
          '接触面的材料设计',
          '面料、网面或填充构造可核对',
          '有分区受力、张力调校或具体散热设计',
        ],
        [
          'structure',
          '框架和承载结构',
          '框架、承载件用材或具体构造已确认',
          '有针对受力的强化设计，或可查具体结构测试',
        ],
      ],
    },
    {
      id: 'service',
      label: '服务',
      max: 10,
      items: [
        [
          'warranty',
          '对应地区的质保',
          '有明确的售后承诺或限期保修',
          '主体至少五年，覆盖范围和例外可辨',
        ],
        [
          'delivery',
          '交付和试退',
          '已确认安装、交付或退换中的一项',
          '同时有交付安排与试用或退回负担的说明',
        ],
      ],
    },
    {
      id: 'function',
      label: '功能',
      max: 20,
      items: [
        ['arms', '扶手调节', '一至两向调节', '三向及以上调节'],
        [
          'controls',
          '其他适配操作',
          '一个可单独操作的头枕、背高、脚托或类似部件',
          '两种独立操作，或有明确的记忆、快捷控制',
        ],
      ],
    },
  ];
  window.ATLAS_DIMENSIONS = dimensions;
  const existing = window.CHAIRS.slice();
  const testedIkea = new Set(['flintan', 'markus', 'jarvfjallet', 'hattefjall', 'gronfjall']);
  function baseRecord(c) {
    const art = window.ART[c.id],
      studied = ['ergonor-e2-pro', 'flintan', 'hattefjall', 'tank'].includes(c.id);
    const sourceFacts = { ...window.ATLAS_BASE_MARKS[c.id] };
    if (testedIkea.has(c.id))
      sourceFacts.structure = [
        2,
        '宜家中国的办公椅品质保证文件点名本系列，列明办公椅的 EN 1335、ANSI/BIFMA X5.1 测试口径。',
        'https://www.ikea.cn/cn/zh/customer-service/returns-claims/guarantee/volmar-markus-and-langfjaell-work-chairs-guarantee-pub1fd94ced',
      ];
    const facts = {};
    for (const [key, [level, ref, link]] of Object.entries(sourceFacts)) {
      const url =
        typeof link === 'number'
          ? window.VIDEO.url + '?t=' + link
          : c[link] || (/^https?:/.test(link || '') ? link : null) || c.url;
      facts[key] = [level, typeof c[ref] === 'string' ? c[ref] : ref, url];
    }
    return {
      id: c.id,
      brand: c.brand,
      name: c.name,
      version: c.version,
      url: c.url,
      loc: c.loc,
      market: '中国大陆销售版本',
      art: studied ? 'assets/studies/' + c.id + '.webp' : art.whole,
      artType: studied ? '原创结构插画' : art.type,
      componentStudy: !!art.componentStudy,
      base: true,
      facts,
    };
  }
  function rate(raw) {
    const axes = dimensions.map((d) => {
      const steps = d.items.map(([key, label, half, full]) => {
        const data = raw.facts?.[key];
        const checked =
          Array.isArray(data) &&
          [0, 1, 2].includes(data[0]) &&
          typeof data[1] === 'string' &&
          data[1].trim().length > 0;
        const max = d.max / 2;
        return {
          key,
          label,
          half,
          full,
          max,
          level: checked ? data[0] : null,
          value: checked ? (data[0] * max) / 2 : null,
          reason: checked ? data[1] : '此配置暂无可核资料。',
          url: checked ? data[2] || raw.url : raw.url,
        };
      });
      const assessed = steps.filter((s) => s.level !== null);
      return {
        ...d,
        steps,
        known: assessed.reduce((n, s) => n + s.max, 0),
        earned: assessed.reduce((n, s) => n + s.value, 0),
      };
    });
    const known = axes.reduce((n, a) => n + a.known, 0),
      earned = axes.reduce((n, a) => n + a.earned, 0);
    return {
      axes,
      known,
      earned,
      possible: earned + 100 - known,
      score: known ? Math.round((earned * 1000) / known) / 10 : null,
    };
  }
  function fromSample(r) {
    const obs = r.observations || {},
      facts = r.facts || {};
    const pick = (...keys) =>
      keys
        .map((k) => facts[k]?.[1])
        .filter(Boolean)
        .join(' ');
    const limitation = '先核对样椅版本、公开资料的适用地区及现场配置。';
    return {
      ...r,
      region: r.market,
      atlasOnly: true,
      sku: r.sku || '',
      price: null,
      priceUrl: r.url,
      priceNote: '该样椅没有核实的大陆在售报价。',
      priceDate: '2026-12-01',
      seatH: r.seatH || null,
      depth: r.depth || null,
      armMin: r.armMin ?? null,
      armFree: r.armFree === true,
      features: r.features?.length
        ? r.features
        : [obs.upright || pick('lumbar', 'seatFit') || r.version],
      posture: r.posture || {},
      material: obs.material || pick('surface', 'structure') || '待核对。',
      arms: pick('arms') || '待核对。',
      lumbar: pick('lumbar', 'forwardSupport') || '待核对。',
      recline: obs.recline || pick('tilt', 'reclineSupport') || '待核对。',
      service: obs.service || pick('warranty', 'delivery') || '该地区的具体条款待核对。',
      notes: r.notes || limitation,
    };
  }
  const samples = window.HUNDRED_PACKS.flatMap((p) =>
    p.items.map((r) => ({ ...r, collection: r.art.split('/')[1] })),
  );
  const records = [...existing.map(baseRecord), ...samples];
  window.ATLAS_RECORDS = records.map((r) => ({ ...r, rating: rate(r) }));
  for (const r of samples) {
    window.CHAIRS.push(fromSample(r));
    window.ART[r.id] = {
      whole: r.art,
      type: r.artType || '原创结构示意',
      source: r.url,
      sourceNote: r.loc,
      componentStudy: !!r.componentStudy,
      focus: {},
    };
  }
})();
