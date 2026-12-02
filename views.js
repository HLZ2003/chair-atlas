function field(name, label, help, unit, min = 1, max = 999, step = '0.1') {
  return `<label class="field" for="f-${name}"><strong>${label}</strong><span class="inputunit"><input id="f-${name}" name="${name}" type="number" inputmode="${step === '1' ? 'numeric' : 'decimal'}" min="${min}" max="${max}" step="${step}" value="${e(fitDraft[name])}" ${name === 'second' && !fitDraft.shared ? 'disabled' : ''} placeholder="选填"><span>${unit}</span></span><small>${help}</small></label>`;
}
function fitPage() {
  return `${heading('FIT FINDER', '按我的条件选椅', '预算和桌下空间用于判断硬性冲突。现用椅的座高、座深用于安排试坐，可按需要把座高设为必需。')}<div class="fit-layout"><form id="fit-form" class="formpanel"><fieldset><legend>预算与常用姿势</legend>${field('budget', '预算上限', '按单把椅子标示价筛选，运费和活动另核。', '元', 1, 999999, '1')}<div class="field"><strong id="poselabel">你最想试哪种坐姿？</strong><div class="chips" role="group" aria-labelledby="poselabel">${[['', '都可以'], ...Object.entries(positions)].map(([v, l]) => `<label class="radiopill"><input type="radio" name="pose" value="${v}" ${fitDraft.pose === v ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div><small>坐姿是偏好。有调节依据的型号优先，其他型号保留到店验证。</small></div></fieldset>
 <fieldset><legend>身体与座面</legend><div class="fieldgrid">${field('seat', '现用椅的参考座高', '找一把自己坐着脚能踩稳的椅子，量地面到座面的高度。', 'cm', 10, 100)}${field('depth', '现用椅的参考座深', '从贴背处到座面前沿，量自己坐着不顶膝窝的现用椅。', 'cm', 10, 100)}</div><label class="switchline"><input type="checkbox" name="seatStrict" ${fitDraft.seatStrict ? 'checked' : ''}>必须覆盖我输入的座高（含共用者）</label><p class="smalltype">座深差异保留为试坐项。座高只有勾选后才会用于排除型号。</p><label class="switchline"><input type="checkbox" name="shared" ${fitDraft.shared ? 'checked' : ''}>这把椅子由两个人共用</label><div id="second-seat" ${fitDraft.shared ? '' : 'hidden'}>${field('second', '第二位使用者的目标座高', '分别覆盖两个人的常用座高，再到店互换调节。', 'cm', 10, 100)}</div></fieldset>
 <fieldset><legend>桌下空间</legend><div class="fieldgrid">${field('clear', '桌下最低净高', '要求椅子推进桌下时填写。量地面到横梁或抽屉最低处。', 'cm', 10, 200)}${field('space', '桌腿间可推入净宽', '量两边桌腿之间最窄处。希望整椅推进去时填写。', 'cm', 10, 400)}</div></fieldset><div class="form-actions"><button class="btn primary" type="submit">${ic('sliders')}查看匹配结果</button><button class="inline" type="button" data-act="resetFit">清空条件</button></div></form>
 <aside class="aside"><div class="asidebox"><span class="eyebrow">测量提示</span><h2>手边没有卷尺？</h2><p>留空也能选。先按预算挑两三把，把家里桌沿、横梁和常用坐姿拍下来，带到门店对照。</p>${href('sources/seat-height', '查看座高与座深的测量依据', 'textlink')}</div><div class="asidebox"><h3>用一个工位试试看</h3><button class="scenario" data-act="scenario" data-id="small">固定矮桌 · 预算 ¥1,000<small>桌下净高 61 cm</small></button><button class="scenario" data-act="scenario" data-id="shared">两人轮用 · 座高差 9 cm<small>座高需覆盖 44 cm 和 53 cm</small></button><p class="smalltype">选择示例会替换当前条件。</p></div></aside></div>`;
}
function fitSummary() {
  const f = state.fit,
    labels = [];
  if (f.budget) labels.push('预算 ≤ ¥' + f.budget);
  if (f.seat) labels.push((f.seatStrict ? '必需座高 ' : '参考座高 ') + f.seat + ' cm');
  if (f.shared) labels.push(f.second ? '另一位 ' + f.second + ' cm' : '两人共用');
  if (f.depth) labels.push('参考座深 ' + f.depth + ' cm');
  if (f.clear) labels.push('桌底净高 ' + f.clear + ' cm');
  if (f.space) labels.push('桌腿净宽 ' + f.space + ' cm');
  if (f.pose) labels.push(positions[f.pose]);
  return labels;
}
function catalogPage() {
  return `${heading('MODEL CATALOG', '产品目录', '按大陆销售版本对照。把想试的型号加入对比，再确认工作姿势与调节范围。')}<div class="score-hub"><p>工位筛选使用已核对的大陆配置。百椅图鉴还收录原片及其他地区的样椅。</p>${href('atlas','浏览全部 '+window.ATLAS_RECORDS.length+' 款本站评分','btn')}</div><section class="filters"><div class="filterrow"><label class="search">${ic('search')}<input type="search" id="catalog-q" aria-label="查找品牌、型号或货号" placeholder="查找品牌、型号或货号" value="${e(state.query)}"></label>${catalogFeatureSelect()}${href('fit', ic('sliders') + '修改工位条件', 'btn')}</div><div class="chips" aria-label="按公开标价筛选">${[...bands, '待询价'].map((b, i) => `<button class="chip" data-act="band" data-id="${i}" aria-pressed="${Number(state.band) === i}">${b}</button>`).join('')}</div>${state.band ? '<p class="smalltype">区间上界计入本档。待询价型号可在「全部价位」或「待询价」查看。</p>' : ''}<div class="applied"><span>工位条件</span>${
    fitSummary().length
      ? fitSummary()
          .map((x) => tag(x))
          .join('')
      : '<span>暂未填写</span>'
  }${fitSummary().length ? '<button class="inline" data-act="clearFit">移除条件</button>' : ''}</div></section><div id="catalog-results">${resultList()}</div>`;
}
const propRows = [
  ['price', '大陆标示价', (c) => cash(c.price)],
  ['version', '大陆版本 / 货号', (c) => [c.version, c.sku].filter(Boolean).join(' · ') || '未披露'],
  ['seat', '座高范围', (c) => range(c.seatH)],
  ['depth', '座深 / 范围', (c) => range(c.depth)],
  ['arms', '扶手调节', (c) => c.arms],
  [
    'armH',
    '地面至扶手顶最低值',
    (c) => (c.armFree ? '可用无扶手配置' : c.armMin != null ? c.armMin + ' cm' : '未披露'),
  ],
  ['width', '整椅宽度', (c) => (c.width != null ? c.width + ' cm' : '未披露')],
  [
    'load',
    '承重 / 测试口径',
    (c) =>
      c.capacity != null
        ? c.capacity + ' kg · ' + (c.capacityNote || '厂商标示最大承重')
        : '未披露',
  ],
  ['lumbar', '腰部支撑', (c) => c.lumbar],
  ['recline', '后仰、阻力与锁定', (c) => c.recline],
  ['material', '座面与椅背材质', (c) => c.material],
  ['service', '售后与试坐退换', (c) => c.service],
  ['note', '版本与选购局限', (c) => c.notes],
];
const val = (fn, c) => {
  const v = fn(c);
  return Array.isArray(v) ? v.join('；') : v || '未披露';
};
function markusPhoto() {
  return (
    '<figure class="familyphoto"><img src="assets/markus-family.jpg" loading="lazy" width="683" height="1024" alt="Mack Male 于 2015 年拍摄的宜家 MARKUS 椅"><figcaption>MARKUS 系列实拍 · 2015 年。外形供辨认，小号货号以大陆商品页为准。 ' +
    ext('https://www.flickr.com/photos/mastermaq/19548745588/', '摄影 Mack Male') +
    ' · ' +
    ext('https://creativecommons.org/licenses/by-sa/2.0/', 'CC BY-SA 2.0') +
    '</figcaption></figure>'
  );
}
function modelLinks(c) {
  const links = [ext(c.url, '产品资料与商品图')];
  if (c.priceUrl && c.priceUrl !== c.url) links.push(ext(c.priceUrl, '核对价格 / 在售版本'));
  if (c.serviceUrl && c.serviceUrl !== c.priceUrl)
    links.push(ext(c.serviceUrl, '售后或品牌服务页'));
  if (c.returnUrl) links.push(ext(c.returnUrl, '退换条件原文'));
  if (c.specUrl && c.specUrl !== c.url)
    links.push(ext(c.specUrl, c.id === 'hbada-e3-pro' ? '厂商系列介绍' : '规格图或说明书'));
  return links.join(' ');
}
function observationFor(c) {
  return c.videoAt == null ? undefined : libraryClips().find((o) => o.seconds === c.videoAt);
}
function matchBlock(c) {
  const a = assess(c);
  const line = (k, v, cl) =>
    v.length
      ? `<div class="reason ${cl}"><b>${k}</b><ul>${v.map((t) => `<li>${e(t)}</li>`).join('')}</ul></div>`
      : '';
  return `<div class="matchbox"><div class="eyebrow">本站匹配推断</div><h2>${a.fail.length ? '与工位条件有冲突' : a.pending.length ? '有条件仍需核对' : fitSummary().length ? '已填尺寸可对照' : '这把椅子适合我的工位吗？'}</h2>${line('条件冲突', a.fail, 'fail') + line('已有依据', a.pass, 'pass') + line('到店核对', a.pending, 'pending')}${!fitSummary().length ? '<p>填入自己的工作座高、桌下净高或预算，查看对应的尺寸判断。</p>' : ''}${state.fit.shared ? '<p>两人分别记下脚掌落地、膝后余量与调节件位置，再交换试坐。</p>' : ''}${href('fit', '调整工位条件', 'textlink')}</div>`;
}
