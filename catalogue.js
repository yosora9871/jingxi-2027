/* Proposal copy is adapted from the supplied marketing blueprint. Image names and notes live in assets/manifest.js. */
window.XISHAN_CONTENT = {
  insights: [
    ['在地识别', '地标视觉趋同，礼盒容易被归为一次性旅游纪念品。', '用山桃、本草、丁未吉羊建立可跨单品延展的京西识别。'],
    ['礼赠价值', '包装与内容彼此割裂，开盒后使用周期短。', '以食匣内包、赏味卡、六宫格收纳回应使用与送礼的双重需求。'],
    ['审美代际', '传统年货的表达难同时满足正式礼赠与年轻互赠。', '传统线承接郑重场合，文创线为个人表达与社交分享留出空间。']
  ],
  strategies: [
    { glyph: '形', title: '借风物定形', body: '把西山山桃、丁未吉羊与京味食材提炼为工笔线稿、篆印和器物纹样。山桃花可上食盒，八宝食材可成一幅本草图鉴。' },
    { glyph: '神', title: '以工艺传神', body: '胡桃木纹、绒布与藏青植绒让礼匣温厚有分量。宣纸留白、细线哑金和珠光厚纸，让开盒的光泽与手感慢慢显现。' },
    { glyph: '意', title: '以器物纳福', body: '拜年有体面，相赠有心意。取出糕点后，石青食盒可作收纳匣；留下一张赏味卡，把京西的年味带回日常。' }
  ],
  tracks: {
    traditional: { mark: 'A', name: '传统方向', title: '宫廷仪礼 · 传世典藏', mood: '端庄厚重，金碧雅致', people: '政商客户、企业集采、拜见长辈与正式年礼', value: '尊贵体面、福泽绵长', craft: '植绒、多层浮纸雕、大面积烫金、木纹特种纸、丝光锦缎' },
    cultural_creative: { mark: 'B', name: '文化创意方向', title: '西山雅集 · 当代风物', mood: '清雅灵动，留白有度', people: '25–40 岁都市白领、文创爱好者、年轻互赠与城市伴手礼', value: '懂审美、有巧思、拆完舍不得扔', craft: '珠光厚纸、击凸浮雕、工笔线稿烫金、环保再生纸、透光与互动结构' }
  },
  palette: {
    traditional: [
      { token: 'imperial_vermilion', name: '宫墙朱红', cmyk: '20, 95, 85, 15', use: '封面、桶身、春联绒布' },
      { token: 'antique_gold', name: '赤金', use: '主标题、印章、祥云描边' },
      { hex: '#C59B27', name: '泥金', use: '传统线烫金补充色' },
      { token: 'walnut_wood', name: '胡桃木棕', use: '木纹盒身、复古底托' },
      { token: 'cloisonne_indigo', name: '景泰藏青', use: '植绒内托、内包压脚' }
    ],
    cultural_creative: [
      { token: 'xishan_mineral_teal', name: '西山石青', use: '福饼外盒、青绿祥云' },
      { hex: '#3B7A7A', name: '石青补色', use: '石青色阶延展' },
      { token: 'celadon_mist', name: '松烟浅绿', use: '酱礼水彩、食材图谱' },
      { hex: '#D8E4DC', name: '松烟浅绿补色', use: '水彩晕染浅阶' },
      { token: 'xuan_paper_ivory', name: '冷金宣白', use: '留白、六宫格、珠光纸' },
      { token: 'craft_ochre', name: '素雅牛皮', use: '山桃花线稿外盒' },
      { token: 'mountain_peach_blush', name: '山桃浅粉', use: '仅点缀桃瓣与锦囊造型' }
    ]
  },
  materials: [
    ['盒身与画面', '350–400g 触感特种纸；压纹木纹纸做礼匣外裱', '350–400g 触感特种纸；环保本色牛皮纸，宣纸肌理印刷'],
    ['题字与纹样', '立体烫金、激凸压纹，适合书法题字与祥云纹样', '哑金细线烫印、局部 UV 与浮雕花瓣'],
    ['内衬与年俗', '藏青植绒覆面；多层激光模切浮纸雕', '珠光厚纸、六宫格底盒暗纹压印']
  ],
  patterns: [
    { name: '自然风物', accent: 'peach', example: '山桃花枝', items: [['山桃花', '以工笔线稿勾枝，花瓣局部浮雕粉金，延展至牛皮纸盒与石青盒。'], ['银杏、冬梅与修竹', '沿春联边缘、红包角部与发财桶环绕纹样展开。']] },
    { name: '丁未吉羊', accent: 'goat', example: '吉羊纳福', items: [['工笔赤金吉羊', '单羊仰首、双羊相望、三羊开泰，走势中藏如意卷云纹。'], ['岁朝清供', '寿桃、双柿、双橘对应寿比南山、事事如意、大吉大利。']] },
    { name: '器物食材', accent: 'food', example: '八宝本草图谱', items: [['八宝本草', '莲藕、黄瓜、萝卜、花生、核桃、香菇、辣椒、青豆，细线配水彩淡彩。'], ['赐福三宝饼模', '粉玫瑰锦囊、金黄五瓣圆饼与青绿双穗；辅以瓷盘青花暗纹。']] },
    { name: '几何底纹', accent: 'key', example: '回字纹 · 祥云', items: [['万字不到头与回字角纹', '用于福饼盒角的烫金细边与六宫格内盒暗压。'], ['青绿祥云与海水江崖', '在桶身底部收边，于春联两侧做叠层纸雕。']] }
  ],
  cakeForms: [
    { title: '锦囊纳福', hue: 'pink', shape: '粉玫瑰福字锦囊', meaning: '招财纳福、花开富贵' },
    { title: '五福临门', hue: 'gold', shape: '金黄五瓣福字圆饼', meaning: '五福俱全、圆满安康' },
    { title: '岁稔福禄', hue: 'green', shape: '青绿双穗福字造型', meaning: '五谷丰登、岁岁有余' }
  ],
  coupletMeasures: [
    ['传统绒布浮雕', '1050 × 173 mm', '798 mm', '573 mm'],
    ['文创珠光书法', '1051 × 170 mm', '649 mm', '500 mm']
  ],
  coupletLines: [
    ['羊年呈祥', '三阳开泰迎百福', '山河锦绣纳千祥', '通用旗舰 · 政企与高端家庭年礼', '开泰纳祥，气势恢宏'],
    ['岁稔年丰', '三阳普照千家喜', '吉羊欢腾万事兴', '企业客户 · 实业与农产风物礼赠', '丰收兴旺，同享丰年'],
    ['春和景明', '三阳送暖开新景', '瑞羊衔春纳吉祥', '都市家庭 · 文旅与年轻客群', '迎春纳福，雅致清朗']
  ],
  products: [
    {
      number: '05', name: '京味酱礼', subtitle: '把家常佐餐，收进一件体面的食匣。',
      common: '八宝酱菜与香菇酱共用一套双格装配。两袋酱菜斜叠入格，香菇酱铝盒竖置，开盒即可见两种京味，也方便拌饭、拌面与佐餐。',
      traditional: {
        hero: 'design_hero_wood_box',
        idea: '以御膳食匣为形，深胡桃木纹承托朱红与泥金。藏青植绒衬出瓷盘画面和酱菜内包，让家常京味有一件礼匣的分量。',
        craft: '双格硬板天地盖。当盒身由白色压纹换成胡桃木纹特种纸，暖棕与藏青拉开明暗，朱红盒面仍是开盒时的视觉焦点。',
        pitch: '京味老手艺，礼匣藏珍馐。',
        retail: '168–198',
        procurement: '政企内部福利、正式往来与高端伴手礼',
        custom: '藏青哑光腰封、专属贺卡；可选木纹盒面企业印章烫金',
        comparison: ['variant_white_embossed_box', 'design_hero_wood_box', '白色压纹方案', '胡桃木纹效果'],
        groups: [
          { title: '单品内包', text: '两袋八宝酱菜和一盒香菇酱，统一瓷盘、书法与底色。', entries: ['inner_unit_pickles', 'inner_unit_mushroom_sauce'] },
          { title: '外盒材质迭代', text: '白色压纹强调纹理，朱红包覆强化节庆色，胡桃木纹与藏青内托作为旗舰组合。', entries: ['variant_white_embossed_box', 'variant_palace_red_mailer', 'design_hero_wood_box'] },
          { title: '双格内托', text: '保留双格内盒，两袋酱菜与一盒香菇酱分区陈列。', entries: ['inner_structure_baseline'] }
        ]
      },
      cultural_creative: {
        hero: 'outer_box_celadon_illustration',
        idea: '把八宝拆成八种可辨认的食材，以松烟浅绿水彩和工笔细线组织成本草图鉴。打开盒盖，京西风物在内外两幅图之间接续。',
        craft: '特种肌理纸飞机盒，盒面与盒盖内侧联动印刷，枝叶局部烫金。附一张「京味拌饭风味图鉴卡」，可作书签或冰箱贴。',
        pitch: '京西山水味，从一匙拌饭开始。',
        retail: '128–158',
        procurement: '城市伴手礼、文旅零售、电商文创',
        custom: '本草赏味卡、联名腰封；企业印章可置于盒面留白',
        comparison: ['inner_lid_botanical_story', 'outer_box_celadon_illustration', '内盖图鉴细节', '礼盒陈列效果'],
        groups: [
          { title: '单品内包与开盒画面', text: '延续 125g 八宝酱菜铝箔自立袋与 100g 香菇酱铝盒的产品配置，图鉴画面从盒面延伸至内盖。', entries: ['outer_box_celadon_illustration', 'inner_lid_botanical_story'] },
          { title: '双格内包与赏味附卡', text: '两袋酱菜与一盒香菇酱并列。香菇酱拌意面、八宝酱菜配茶泡饭，赏味卡也可留作书签。', entries: ['sauce_inner_finish', 'sauce_tasting_card'] }
        ]
      }
    },
    {
      number: '06', name: '福饼礼盒', subtitle: '石景山赐福三宝，三款福相，各成一味。',
      common: '三款造型各两枚，共六枚定制中式糕点。建议单枚 50–60g，配半透明硫酸纸托与浅米色回纹暗压六宫格底盒。',
      traditional: {
        hero: 'outer_box_kraft_peach_emboss',
        idea: '从西山早春的山桃花枝取形，以牛皮纸的原色托起细线烫金。红金抽屉版用同一组六宫格，把花与福字带入更隆重的年礼场景。',
        craft: '书型精装盒或抽拉套盒。鎏金「福饼」收在回字框内，桃瓣局部击凸，花叶处以青绿轻点。',
        pitch: '一盒三福，京西赏花茶点。',
        retail: '158–198',
        procurement: '商务茶歇、企业年礼、节庆孝亲',
        custom: '礼匣腰封、企业贺卡；牛皮纸或红金外盒可选盒面烫金',
        comparison: ['fubing_form_drawing', 'inner_grid_detail_topdown', '三宝造型设计稿', '六宫格实物效果'],
        groups: [
          { title: '两款传统外盒', text: '原色牛皮纸呈现桃枝烫金浮雕，红金拼色抽屉以开合动作加强节庆感。', entries: ['outer_box_kraft_peach_emboss', 'outer_box_red_gold_drawer'] },
          { title: '六宫格内盒', text: '一格一饼，三式各二。暗纹底盒与半透明硫酸纸托衬出饼模纹样。', entries: ['inner_grid_detail_embossed', 'inner_grid_detail_topdown'] }
        ]
      },
      cultural_creative: {
        hero: 'outer_box_teal_gold',
        idea: '用石青托起粉白山桃与赤金「福饼」。开盒是满眼春色，取下格栅后可把食盒留作桌面收纳匣。',
        craft: '石青触感特种纸天地盖或磁吸翻盖。侧边竖排金字，米白暗纹六宫格内托，搭配镂空山桃花透光书签或赏味折页。',
        pitch: '把京西春天装进食盒。',
        retail: '138–168',
        procurement: '茶空间联名、都市互赠、文旅与小红书零售',
        custom: '联名腰封、赏味贺卡；石青盒面可选哑金企业印章',
        comparison: ['fubing_form_drawing', 'fubing_open_bookbox', '三宝造型设计稿', '石青书型盒实物效果'],
        groups: [
          { title: '外盒、内格与开盒细节', text: '石青赏花食盒保留六宫格排布，书型磁吸盒开启后可搭配透光书签。', entries: ['outer_box_teal_gold', 'fubing_open_bookbox'] }
        ]
      }
    },
    {
      number: '07', name: '羊年对联红包发财桶', subtitle: '一桶相赠，春联、福字与红包都齐了。',
      common: '圆筒发财桶内收一套春联（上联、下联、横批）、一张福字和六枚定制红包。两条工艺路径各自使用对应的工程尺寸稿。',
      traditional: {
        hero: 'bucket_hero_nafu',
        idea: '红绒布、叠层纸雕和鎏金题字保留年俗的郑重。以双白羊、银杏与青绿祥云起伏作层次，宫灯只作为福字顶部的小器物。',
        craft: '朱红圆筒配宽幅金色提带，底部以青绿祥云海水纹收口。暖红国画红包分「吉羊纳福」「三羊开泰」「步步高升」三款，各两枚。',
        pitch: '一桶纳尽羊年百福。',
        retail: '198–238',
        procurement: '政企与高端家庭、节庆集采',
        custom: '桶身礼贴、企业贺卡；可选桶身烫金企业印章',
        comparison: ['couplet_engineering_layout', 'couplet_physical_velvet_render', '绒布春联工程稿', '绒布纸雕实物效果'],
        groups: [
          { title: '工程稿与绒布纸雕实物效果', text: '上、下联 1049.97 × 173.31 mm；横批 797.5 mm；福字 573.1 mm。', entries: ['couplet_engineering_layout', 'couplet_physical_velvet_render'] },
          { title: '国画羊年红包', text: '国画暖红平面稿、场景效果与工笔吉羊母稿相互对照。', entries: ['red_envelope_flat_art', 'red_envelope_physical_scene', 'goat_illustration_source_a', 'goat_illustration_source_b'] },
          { title: '发财桶成品效果', text: '主推「纳福 · 三阳开泰」圆筒，并提供「三阳开泰 / 步步高升」双子桶。', entries: ['bucket_hero_nafu', 'bucket_duo_set', 'bucket_velvet_set'] }
        ]
      },
      cultural_creative: {
        hero: 'bucket_hero_calligraphy',
        idea: '让「羊年吉祥」大字占据桶身视觉，旁置寿桃、双柿、双橘的岁朝清供。珠光厚纸托起行草的墨韵与烫金。',
        craft: '行草春联配几何羊形福字。红包可选雅致果盘或中英谐音趣福，分别呼应岁朝清供雅趣与年轻社交礼赠两种心境。',
        pitch: '当代年轻人的第一桶艺术年礼。',
        retail: '168–198',
        procurement: '城市伴手礼、文创零售、团队新春礼',
        custom: '联名贺卡、主题红包与桶身礼贴；可选桶面烫金企业印章',
        comparison: ['couplet_engineering_layout_calligraphy', 'couplet_physical_pearl_paper', '珠光春联工程稿', '珠光行草实物效果'],
        groups: [
          { title: '工程稿与珠光书法实物效果', text: '上、下联 1050.55 × 170.04 mm；横批 649.46 mm；福字 500.21 mm。', entries: ['couplet_engineering_layout_calligraphy', 'couplet_physical_pearl_paper'] },
          { title: '岁朝果盘与中英谐音红包', text: '果盘雅致版以寿桃、橘子与柿子寄语；趣福版参考「Good 够的」「friend 福瑞德」「wonderful 旺德福」。', entries: ['red_envelope_fruit_flat', 'red_envelope_fruit_scene', 'red_envelope_pun_reference'] },
          { title: '发财桶成品效果', text: '以大书法的桶身比例为参照，延展出「羊年吉祥」与果盘插画的石景山新春圆筒。', entries: ['bucket_reference_benchmark', 'bucket_hero_calligraphy', 'bucket_pearl_set'] }
        ]
      }
    }
  ],
  bundles: [
    { title: '小福伴手礼', price: '100–200', contents: '福饼或京味酱礼，任一单盒', audience: '个人选购 · 文旅伴手礼', hue: 'paper' },
    { title: '双福迎春礼', price: '268–368', contents: '福饼 + 羊年发财桶', audience: '企业集采 · 亲友拜年', hue: 'green' },
    { title: '京西全家福典藏箱', price: '498–688', contents: '三大礼盒全套 + 定制手提礼袋', audience: '政商高端礼赠', hue: 'red' }
  ],
  timeline: [
    { when: '腊月前 · B 端锁量', title: '企业集采预售', text: '举办政企集采品鉴会，寄送微缩材质工艺样盒，主推双福迎春礼与京西全家福典藏箱。' },
    { when: '腊八至小年 · 线上开箱', title: '小红书与抖音', text: '聚焦可复用的石青收纳匣与中英谐音红包，邀请本地文旅达人参与开箱。' },
    { when: '新春销售期 · 线下转化', title: '石景山快闪茶席', text: '在石景山文旅商圈、模式口等点位，现泡热茶配试吃福饼，并陈列三档组合。' }
  ],
  topics: ['#把京西春天装进食盒', '#当代年轻人的第一桶年礼'],
  teaRoute: ['看礼与选档', '奉茶试吃', '开盒体验', '挑礼结算或登记集采'],
  enterprise: [
    ['100', '套起订', '定制腰封与专属贺卡'],
    ['500', '套起订', '支持盒面烫金企业印章']
  ],
  opening: [
    ['见纹', '揭开磁吸书型盒，先见石青、山桃花与细线烫金。'],
    ['赏味', '六宫格依次呈现锦囊纳福、五福临门、岁稔福禄。'],
    ['留器', '取出格栅把空盒留为桌面收纳匣，透光书签日常可用。']
  ],
  assetTitles: {
    design_hero_wood_box: '胡桃木纹天地盖', variant_white_embossed_box: '白色压纹天地盖', variant_palace_red_mailer: '朱红全覆盖飞机盒',
    inner_unit_pickles: '八宝酱菜铝箔袋 · 125g', inner_unit_mushroom_sauce: '香菇酱铝箔盒 · 100g', inner_structure_baseline: '基础双格装配',
    outer_box_celadon_illustration: '青绿本草图鉴盒', inner_lid_botanical_story: '内盖食材图鉴',
    outer_box_kraft_peach_emboss: '山桃牛皮纸浮雕', outer_box_red_gold_drawer: '红金抽屉套盒', inner_grid_detail_embossed: '六宫格斜俯细节', inner_grid_detail_topdown: '三款福饼近景', outer_box_teal_gold: '石青赏花食盒',
    couplet_engineering_layout: '绒布纸雕工程稿 · 1.jpg', couplet_engineering_layout_calligraphy: '珠光书法工程稿 · 2.jpg', couplet_comparison_master_sheet: '西山羊年对联总图',
    couplet_physical_velvet_render: '绒布烫金与多层纸雕', couplet_physical_pearl_paper: '珠光厚纸与烫金行草',
    red_envelope_flat_art: '国画羊年 · 平面稿', red_envelope_physical_scene: '国画羊年 · 陈列效果', goat_illustration_source_a: '吉羊纳福 · 工笔原稿', goat_illustration_source_b: '三羊开泰 · 工笔原稿',
    red_envelope_fruit_flat: '岁朝果盘 · 平面稿', red_envelope_fruit_scene: '岁朝果盘 · 陈列效果', red_envelope_pun_reference: '中英谐音 · 趣福参考',
    bucket_hero_nafu: '纳福 · 三阳开泰', bucket_duo_set: '三阳开泰 · 步步高升', bucket_reference_benchmark: '大字圆筒 · 造型参考', bucket_hero_calligraphy: '羊年吉祥 · 清供果盘',
    fubing_form_drawing: '石景山赐福三宝 · 造型画稿',
    material_board: '双轨材质与工艺样板', pattern_tiles: '京西风物四联纹样母版',
    sauce_inner_finish: '青绿礼盒 · 双格内包细节', sauce_tasting_card: '京味赏味卡 · 宣纸与朱印',
    fubing_open_bookbox: '石青书型盒 · 六宫格与透光书签',
    bucket_velvet_set: '绒金纳福桶 · 全套陈列', bucket_pearl_set: '墨韵趣福桶 · 全套陈列',
    family_tea_table: '京西全家福 · 三礼茶席'
  }
};
