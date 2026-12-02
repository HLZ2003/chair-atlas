'use strict';

// Public on-screen readings. Each timecode identifies an original review card.
window.SCORE_DATA = {
  "source": {
    "author": "雨哥椅子评测",
    "title": "看完再选不踩坑！一条视频入门人体工学椅，历时1个月精心制作，全程无尿点！选椅子，看这一条视频就够了",
    "url": "https://www.bilibili.com/video/BV1Pg11zAEBx/",
    "chapters": "https://api.bilibili.com/x/player/v2?bvid=BV1Pg11zAEBx&cid=44022762481",
    "durationSeconds": 9721,
    "published": "2026-11-29",
    "checked": "2026-12-01",
    "method": "使用原片公开 720p 播放源，逐张读取雷达图周围标注的数值、综合分和型号。秒位指向可看清该卡的画面。"
  },
  "dimensions": [
    {
      "key": "forward",
      "label": "前倾",
      "max": 12
    },
    {
      "key": "upright",
      "label": "正坐",
      "max": 16
    },
    {
      "key": "recline",
      "label": "后仰",
      "max": 12
    },
    {
      "key": "material",
      "label": "材料",
      "max": 30
    },
    {
      "key": "service",
      "label": "服务",
      "max": 10
    },
    {
      "key": "function",
      "label": "功能",
      "max": 20
    }
  ],
  "rules": [
    {
      "title": "两个价格都属于录制时的估计",
      "text": "原片同时标记常见购买价与大促预估，后者参考双十一、618 等活动。券和购买时间会影响实付。下方样椅沿用原片价格章节。",
      "seconds": 1161
    },
    {
      "title": "六个分项共用一百分制",
      "text": "原卡分别列出前倾 12 分、正坐 16 分、后仰 12 分、材料 30 分、服务 10 分、功能 20 分的上限。本站逐项抄录画面的数字，综合分也按画面记录。",
      "seconds": 1182
    },
    {
      "title": "重点看你实际使用的姿势",
      "text": "作者分别看前倾、正坐和后仰时的承托，建议按日常使用最多的姿势读相应分项。三种姿势的得分可以相差很多。",
      "seconds": 1188
    },
    {
      "title": "功能读数要回到具体调节件",
      "text": "作者把功能差异放进各型号的讲解。可以按工作时实际会用的座深、扶手或后仰调节去看样椅，而非用功能分替自己选择。",
      "seconds": 1212
    },
    {
      "title": "材料分给出汇总读数",
      "text": "作者说明篇幅有限，材料项在卡上给出分值，许多具体理由未展开。简介也说明部分细项评分未公开。",
      "seconds": 1230
    },
    {
      "title": "服务占 10 分",
      "text": "作者把安装方式、保修与退运相关保障放在服务项。整椅开箱能坐与送货后再预约上门安装，在他的评估中有不同体验。",
      "seconds": 1242
    },
    {
      "title": "保修看整椅及部件例外",
      "text": "作者以整椅五年质保为这一环节的给分参照，也会看易损件或电子件是否另设期限，以及返修运费由谁负担。详细分值分配未披露。",
      "seconds": 1317
    },
    {
      "title": "整椅发货也要看退回成本",
      "text": "作者考虑不同地址的运费承担，消费者试坐不适合时退回整椅的实际支出会影响其服务评价。门店购买应另行核对渠道条款。",
      "seconds": 1353
    },
    {
      "title": "综合分要放在预算和用途里读",
      "text": "作者说本期整体分值偏低，并以当时行业可达到的水平来衡量各项。便宜型号仍可能满足某个人的工作需求。",
      "seconds": 1392
    },
    {
      "title": "卡上的体型是作者建议区间",
      "text": "作者解释，区间以外的人仍可能使用样椅。身高与体重只是试坐起点，不代表厂商承重上限、强制身高界线或医学适配结论。",
      "seconds": 1479
    }
  ],
  "awards": [],
  "awardScope": "在核实的样椅评分卡、测评前言与结语抽查中，未核实星级、S/A/B 分档或授奖规则。",
  "models": [
    {
      "id": "enova-2",
      "name": "ENOVA 乐享派 2 代",
      "version": "海绵座",
      "band": "1000 元以内",
      "seconds": 1605,
      "total": 35,
      "scores": {
        "forward": 6.8,
        "upright": 8.1,
        "recline": 3.8,
        "material": 8.35,
        "service": 4.3,
        "function": 3.65
      },
      "fit": "原卡体型参考：身高 165–180 cm，体重 95–190 斤。",
      "limit": "原片综合分属于片中海绵座样椅。目录的无脚踏选件与原片能否逐项对应仍待核实。",
      "catalogId": "enova-2",
      "matchLevel": "同型号 / 同代样椅",
      "matchNote": "原片与目录均为乐享派 2 代海绵座。原片未列商品货号，目录的无脚踏配置仍需核对。"
    },
    {
      "id": "yg-1730",
      "name": "京东京造 Z5 Ultra",
      "version": "",
      "band": "1000 元以内",
      "seconds": 1730,
      "total": 36.6,
      "scores": {
        "forward": 7.1,
        "upright": 9.9,
        "recline": 4.1,
        "material": 5.3,
        "service": 4.3,
        "function": 5.9
      },
      "fit": "原卡体型参考：身高 165–190 cm，体重 90–170 斤。",
      "limit": "原片记录的是当期样椅，现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-1874",
      "name": "京东京造 Z7 Pro",
      "version": "",
      "band": "1000 元以内",
      "seconds": 1874,
      "total": 39.25,
      "scores": {
        "forward": 7.3,
        "upright": 9.5,
        "recline": 3.5,
        "material": 8.75,
        "service": 5.3,
        "function": 4.9
      },
      "fit": "原卡体型参考：身高 165–180 cm，体重 90–180 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-2050",
      "name": "ENOVA 智慧家",
      "version": "2 代 pro",
      "band": "1000 元以内",
      "seconds": 2050,
      "total": 35.85,
      "scores": {
        "forward": 6.6,
        "upright": 8.3,
        "recline": 4.5,
        "material": 8.4,
        "service": 1.8,
        "function": 6.25
      },
      "fit": "原卡体型参考：身高 165–185 cm，体重 90–180 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-2250",
      "name": "Everseat Luna",
      "version": "",
      "band": "1000 元以内",
      "seconds": 2250,
      "total": 41.65,
      "scores": {
        "forward": 6.3,
        "upright": 9.5,
        "recline": 5.4,
        "material": 10.65,
        "service": 2.3,
        "function": 7.5
      },
      "fit": "原卡体型参考：身高 158–175 cm，体重 90–170 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-2375",
      "name": "京东京造 Z9 Pro",
      "version": "二代",
      "band": "1000 元以内",
      "seconds": 2375,
      "total": 38.7,
      "scores": {
        "forward": 5.4,
        "upright": 8.6,
        "recline": 4.1,
        "material": 9.6,
        "service": 5.3,
        "function": 5.7
      },
      "fit": "原卡体型参考：身高 165–180 cm，体重 110–180 斤。",
      "limit": "原片记录的是当期样椅，现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-2493",
      "familyCatalogId": "zuoyi-t8-pro-plus",
      "familyMatch": "同为 T8 pro+。原片展示黑色样椅，目录为灰色线控款；脚托、货号和全部配件未能与样椅核同。",
      "name": "座易 T8 pro+",
      "version": "",
      "band": "1000 元以内",
      "seconds": 2493,
      "total": 40.9,
      "scores": {
        "forward": 6.8,
        "upright": 8.2,
        "recline": 5.8,
        "material": 9.85,
        "service": 1.8,
        "function": 8.45
      },
      "fit": "原卡体型参考：身高 160–180 cm，体重 110–180 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-2685",
      "familyCatalogId": "ue-walker-300-pro-plus",
      "familyMatch": "原卡写沃克 300 Pro+，底盘栏列出座深可调。京东指南的对照款写座深固定，文末关联 300 Pro+ 货号。请店员演示滑座并核对铭牌。",
      "name": "永艺 沃克 300 Pro+",
      "version": "",
      "band": "1000 元以内",
      "seconds": 2685,
      "total": 39.95,
      "scores": {
        "forward": 6.4,
        "upright": 8.6,
        "recline": 4.8,
        "material": 10.1,
        "service": 2.2,
        "function": 7.85
      },
      "fit": "原卡体型参考：身高 165–185 cm，体重 115–180 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-2870",
      "name": "ENOVA 时尚家",
      "version": "3 代 Pro",
      "band": "1000 元以内",
      "seconds": 2870,
      "total": 39.35,
      "scores": {
        "forward": 7.1,
        "upright": 10.1,
        "recline": 5,
        "material": 8.55,
        "service": 2,
        "function": 6.6
      },
      "fit": "原卡体型参考：身高 165–185 cm，体重 90–180 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-2960",
      "name": "条顿骑士 钢盾首领",
      "version": "二代",
      "band": "1000 元以内",
      "seconds": 2960,
      "total": 39,
      "scores": {
        "forward": 5.1,
        "upright": 8,
        "recline": 4,
        "material": 12.1,
        "service": 3.2,
        "function": 6.6
      },
      "fit": "原卡体型参考：身高 168–185 cm，体重 130–220 斤。",
      "limit": "原片记录的是当期样椅，现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-3040",
      "name": "网易严选 S9 master",
      "version": "",
      "band": "1000 元以内",
      "seconds": 3040,
      "total": 37.95,
      "scores": {
        "forward": 7,
        "upright": 9.4,
        "recline": 3.2,
        "material": 9.05,
        "service": 1.6,
        "function": 7.7
      },
      "fit": "原卡体型参考：身高 165–180 cm，体重 90–170 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "hbada-p2-ultra",
      "name": "黑白调 P2 Ultra",
      "version": "二代",
      "band": "1000–2000 元",
      "seconds": 3192,
      "total": 41.5,
      "scores": {
        "forward": 7.2,
        "upright": 11.3,
        "recline": 5.3,
        "material": 7.1,
        "service": 2.2,
        "function": 8.4
      },
      "fit": "原卡体型参考：身高 160–180 cm，体重 90–180 斤。",
      "limit": "原片综合分属于当期 P2 Ultra 二代样椅。购买霜白脚托款时，需另核颜色、脚托及货号。",
      "catalogId": "hbada-p2-ultra",
      "matchLevel": "同型号 / 同代样椅",
      "matchNote": "原片为 P2 Ultra 二代，目录为霜白脚托款。原片没有标注下单货号或整套选件。"
    },
    {
      "id": "yg-3295",
      "name": "Everseat Flex6 Ultra",
      "version": "",
      "band": "1000–2000 元",
      "seconds": 3295,
      "total": 46.25,
      "scores": {
        "forward": 7.2,
        "upright": 9.7,
        "recline": 4.1,
        "material": 12.85,
        "service": 2.3,
        "function": 10.1
      },
      "fit": "原卡体型参考：身高 168–190 cm，体重 90–200 斤。",
      "limit": "原片记录的是当期样椅，现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-3410",
      "name": "恋树 玲珑",
      "version": "",
      "band": "1000–2000 元",
      "seconds": 3410,
      "total": 48,
      "scores": {
        "forward": 7.1,
        "upright": 11.6,
        "recline": 3.5,
        "material": 13.9,
        "service": 5.3,
        "function": 6.6
      },
      "fit": "原卡体型参考：身高 148–168 cm，体重 90–180 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-3710",
      "name": "ENOVA 竞技大师",
      "version": "",
      "band": "1000–2000 元",
      "seconds": 3710,
      "total": 52.55,
      "scores": {
        "forward": 7.2,
        "upright": 13,
        "recline": 6.2,
        "material": 14.65,
        "service": 2,
        "function": 9.5
      },
      "fit": "原卡体型参考：身高 165–185 cm，体重 115–180 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-3810",
      "name": "恋树 玲珑",
      "version": "双背",
      "band": "1000–2000 元",
      "seconds": 3810,
      "total": 55.45,
      "scores": {
        "forward": 7.7,
        "upright": 13.5,
        "recline": 5.1,
        "material": 11.95,
        "service": 10,
        "function": 7.2
      },
      "fit": "原卡体型参考：身高 155–175 cm，体重 60–180 斤。",
      "limit": "原片记录的是当期样椅，现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-3940",
      "name": "赛谷 L8",
      "version": "",
      "band": "1000–2000 元",
      "seconds": 3940,
      "total": 45.45,
      "scores": {
        "forward": 4.3,
        "upright": 8.3,
        "recline": 3.8,
        "material": 15.45,
        "service": 6.5,
        "function": 7.1
      },
      "fit": "原卡体型参考：身高 168–187 cm，体重 90–200 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-4185",
      "familyCatalogId": "lianshu-l1-foam",
      "familyMatch": "同为 L1 海绵座。目录限定黑色、4D 扶手和脚托；原片未给货号，脚托及销售配置未能核同。",
      "name": "恋树 L1",
      "version": "海绵座",
      "band": "1000–2000 元",
      "seconds": 4185,
      "total": 58.35,
      "scores": {
        "forward": 8.4,
        "upright": 13.5,
        "recline": 6,
        "material": 17.2,
        "service": 5.6,
        "function": 7.65
      },
      "fit": "原卡体型参考：身高 165–192 cm，体重 115–240 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-4330",
      "name": "条顿骑士 龙盾领主",
      "version": "网布座",
      "band": "1000–2000 元",
      "seconds": 4330,
      "total": 58.65,
      "scores": {
        "forward": 6.9,
        "upright": 10.9,
        "recline": 6.6,
        "material": 16.55,
        "service": 7.5,
        "function": 10.2
      },
      "fit": "原卡体型参考：身高 165–185 cm，体重 90–190 斤。",
      "limit": "原片记录的是当期样椅，现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-4480",
      "name": "西昊 C300",
      "version": "二代 Pro",
      "band": "1000–2000 元",
      "seconds": 4480,
      "total": 48.8,
      "scores": {
        "forward": 6.2,
        "upright": 10.5,
        "recline": 5.9,
        "material": 13.85,
        "service": 4.5,
        "function": 7.85
      },
      "fit": "原卡体型参考：身高 160–185 cm，体重 90–180 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-4660",
      "name": "沃时 天策 AIR2.0",
      "version": "",
      "band": "1000–2000 元",
      "seconds": 4660,
      "total": 61.7,
      "scores": {
        "forward": 6.9,
        "upright": 12.2,
        "recline": 6.1,
        "material": 20.9,
        "service": 6,
        "function": 9.6
      },
      "fit": "原卡体型参考：身高 168–195 cm，体重 100–190 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "hbada-e3-pro",
      "name": "黑白调 E3 pro",
      "version": "五代",
      "band": "2000–3000 元",
      "seconds": 4810,
      "total": 49.9,
      "scores": {
        "forward": 7,
        "upright": 11.1,
        "recline": 6.2,
        "material": 12.6,
        "service": 3.5,
        "function": 9.5
      },
      "fit": "原卡体型参考：身高 160–185 cm，体重 90–180 斤。",
      "limit": "原片样椅与目录款配色不同，脚托选配与销售货号未能在片中核同。",
      "catalogId": "hbada-e3-pro",
      "matchLevel": "同型号 / 同代样椅",
      "matchNote": "原片 E3 pro 五代展示白色样椅，目录为曜石黑脚托款。画面综合分对应所拍样椅。"
    },
    {
      "id": "yg-5120",
      "name": "恋树 L2",
      "version": "韩网版",
      "band": "2000–3000 元",
      "seconds": 5120,
      "total": 69.6,
      "scores": {
        "forward": 8.2,
        "upright": 14,
        "recline": 6.9,
        "material": 21.05,
        "service": 10,
        "function": 9.45
      },
      "fit": "原卡体型参考：身高 165–192 cm，体重 110–240 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-5460",
      "name": "永艺 Flow550D",
      "version": "",
      "band": "2000–3000 元",
      "seconds": 5460,
      "total": 54.95,
      "scores": {
        "forward": 5.6,
        "upright": 10.5,
        "recline": 7,
        "material": 17.25,
        "service": 7.5,
        "function": 7.1
      },
      "fit": "原卡体型参考：身高 155–183 cm，体重 90–180 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-5660",
      "name": "高田 推拿师 Ultra",
      "version": "海绵座",
      "band": "2000–3000 元",
      "seconds": 5660,
      "total": 61.55,
      "scores": {
        "forward": 7.9,
        "upright": 10.7,
        "recline": 5.6,
        "material": 21.15,
        "service": 7,
        "function": 9.2
      },
      "fit": "原卡体型参考：身高 160–182 cm，体重 90–190 斤。",
      "limit": "原片记录的是当期样椅，现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-5860",
      "name": "清闲 S1",
      "version": "",
      "band": "2000–3000 元",
      "seconds": 5860,
      "total": 66.8,
      "scores": {
        "forward": 8.8,
        "upright": 14.7,
        "recline": 9.2,
        "material": 17.8,
        "service": 7.5,
        "function": 8.8
      },
      "fit": "原卡建议按座深分别试坐。48 cm 座深对应身高 168–185 cm，45 cm 座深对应 158–175 cm，两者的体重参考均为 90–180 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-6230",
      "name": "ENOVA 合金大师",
      "version": "二代大师版",
      "band": "2000–3000 元",
      "seconds": 6230,
      "total": 61.6,
      "scores": {
        "forward": 7.9,
        "upright": 12.4,
        "recline": 6,
        "material": 22.8,
        "service": 2,
        "function": 10.5
      },
      "fit": "原卡体型参考：身高 165–185 cm，体重 90–190 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-6375",
      "name": "MSI 微星 A10",
      "version": "",
      "band": "2000–3000 元",
      "seconds": 6375,
      "total": 48.55,
      "scores": {
        "forward": 7,
        "upright": 10.3,
        "recline": 4.4,
        "material": 17.65,
        "service": 3,
        "function": 6.2
      },
      "fit": "原卡体型参考：身高 165–192 cm，体重 100–300 斤。",
      "limit": "原片记录的是当期样椅，现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-6550",
      "name": "保友 优旗舰",
      "version": "2 代",
      "band": "2000–3000 元",
      "seconds": 6550,
      "total": 66.15,
      "scores": {
        "forward": 10.8,
        "upright": 13.8,
        "recline": 6.5,
        "material": 18.95,
        "service": 7.5,
        "function": 8.6
      },
      "fit": "原卡体型参考：身高 160–185 cm，体重 90–180 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-6710",
      "name": "永艺 Flow550",
      "version": "至臻",
      "band": "2000–3000 元",
      "seconds": 6710,
      "total": 65.7,
      "scores": {
        "forward": 7.3,
        "upright": 12.2,
        "recline": 7.8,
        "material": 21.3,
        "service": 10,
        "function": 7.1
      },
      "fit": "原卡体型参考：身高 155–182 cm，体重 90–180 斤。",
      "limit": "原片记录的是当期样椅，现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-6865",
      "name": "Ergomax Evolution2",
      "version": "PROMAX",
      "band": "2000–3000 元",
      "seconds": 6865,
      "total": 69.85,
      "scores": {
        "forward": 8.4,
        "upright": 13.1,
        "recline": 6.3,
        "material": 23.85,
        "service": 9,
        "function": 9.2
      },
      "fit": "原卡体型参考：身高 165–192 cm，体重 85–200 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-7060",
      "name": "联优 朱雀",
      "version": "",
      "band": "2000–3000 元",
      "seconds": 7060,
      "total": 54.55,
      "scores": {
        "forward": 8,
        "upright": 9.3,
        "recline": 6.2,
        "material": 17.65,
        "service": 7.5,
        "function": 5.9
      },
      "fit": "原卡体型参考：身高 165–180 cm，体重 120–180 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-7200",
      "name": "黑白调 T8 max",
      "version": "",
      "band": "2000–3000 元",
      "seconds": 7200,
      "total": 65.15,
      "scores": {
        "forward": 9,
        "upright": 14.6,
        "recline": 7.3,
        "material": 16.65,
        "service": 4.5,
        "function": 13.1
      },
      "fit": "原卡体型参考：身高 160–180 cm，体重 90–180 斤。",
      "limit": "原卡除了六个有名称和分数的维度，还显示一处“undefined”。该处没有数值。",
      "catalogId": null
    },
    {
      "id": "ergonor-e2-pro",
      "name": "保友 金豪 E2 pro",
      "version": "",
      "band": "3000 元以上",
      "seconds": 7390,
      "total": 61.37,
      "scores": {
        "forward": 9.2,
        "upright": 13.1,
        "recline": 6.6,
        "material": 22.57,
        "service": 7.5,
        "function": 9
      },
      "fit": "原卡体型参考：身高 160–185 cm，体重 80–190 斤。",
      "limit": "这张卡的六个分项相加为 67.97，原卡综合分显示 61.37。原片样椅的网面颜色和目录销售配置也有差别。",
      "catalogId": "ergonor-e2-pro",
      "matchLevel": "同型号 / 同代样椅",
      "matchNote": "原片的 E2 pro 展示深色网座，目录为银白网配置。两者属于同型号，网面、选配和销售货号需分别确认。"
    },
    {
      "id": "yg-7710",
      "name": "高田 蝴蝶 Ultra",
      "version": "",
      "band": "3000 元以上",
      "seconds": 7710,
      "total": 68.8,
      "scores": {
        "forward": 8.3,
        "upright": 12,
        "recline": 6.9,
        "material": 22.6,
        "service": 10,
        "function": 9
      },
      "fit": "原卡体型参考：身高 160–182 cm，体重 90–190 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-8010",
      "name": "西昊 H300 pro",
      "version": "",
      "band": "3000 元以上",
      "seconds": 8010,
      "total": 63.35,
      "scores": {
        "forward": 9.3,
        "upright": 14.5,
        "recline": 7.5,
        "material": 14.95,
        "service": 7,
        "function": 10.1
      },
      "fit": "原卡体型参考：身高 160–180 cm，体重 85–190 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-8210",
      "name": "清闲 OC1 PRO",
      "version": "",
      "band": "3000 元以上",
      "seconds": 8210,
      "total": 69.25,
      "scores": {
        "forward": 8.7,
        "upright": 14.6,
        "recline": 9.1,
        "material": 19.55,
        "service": 7,
        "function": 10.3
      },
      "fit": "原卡区分两种座深：48 cm 版建议身高 168–185 cm，45 cm 版建议身高 158–175 cm。两版体重参考均为 90–180 斤。",
      "limit": "原片记录的是当期样椅，现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-8460",
      "name": "清闲 Maxis",
      "version": "机械版",
      "band": "3000 元以上",
      "seconds": 8460,
      "total": 66.55,
      "scores": {
        "forward": 9.1,
        "upright": 15.2,
        "recline": 9.5,
        "material": 19.45,
        "service": 4.5,
        "function": 8.8
      },
      "fit": "原卡体型参考：身高 178–195 cm，体重 190–260 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-8805",
      "name": "黑白调 X7 max",
      "version": "",
      "band": "3000 元以上",
      "seconds": 8805,
      "total": 66.5,
      "scores": {
        "forward": 7.4,
        "upright": 12.8,
        "recline": 6.6,
        "material": 19.7,
        "service": 4.5,
        "function": 15.5
      },
      "fit": "原卡体型参考：身高 160–185 cm，体重 90–190 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-8940",
      "name": "赫曼米勒 AERON2",
      "version": "中号",
      "band": "3000 元以上",
      "seconds": 8940,
      "total": 60.75,
      "scores": {
        "forward": 5.7,
        "upright": 12,
        "recline": 4.1,
        "material": 23.25,
        "service": 10,
        "function": 5.7
      },
      "fit": "原卡体型参考：身高 158–180 cm，体重 90–190 斤。",
      "limit": "原片记录的是当期样椅，现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-9230",
      "name": "Steelcase 世楷 Leap",
      "version": "V2",
      "band": "3000 元以上",
      "seconds": 9230,
      "total": 50.15,
      "scores": {
        "forward": 8.3,
        "upright": 9,
        "recline": 4,
        "material": 16.7,
        "service": 7.5,
        "function": 4.65
      },
      "fit": "原卡体型参考：身高 155–178 cm，体重 80–190 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    },
    {
      "id": "yg-9500",
      "name": "赫曼米勒 Embody",
      "version": "罗技联名",
      "band": "3000 元以上",
      "seconds": 9500,
      "total": 62.55,
      "scores": {
        "forward": 8.8,
        "upright": 11.9,
        "recline": 5,
        "material": 21.35,
        "service": 10,
        "function": 5.5
      },
      "fit": "原卡体型参考：身高 160–185 cm，体重 90–220 斤。",
      "limit": "原片记录的是当期样椅；现售版本、选配或调整后的服务条款可能不同。",
      "catalogId": null
    }
  ]
};
