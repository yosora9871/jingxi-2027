'use strict';

const manifest = window.XISHAN_MANIFEST;
const copy = window.XISHAN_CONTENT;
const byId = id => document.getElementById(id);
const trackKeys = ['traditional', 'cultural_creative'];
const assets = new Map();
const replacementIds = new Map();
const uploads = new Map();
const coverArt = {
  traditional: { role: 'bucket_duo_set', name: '传统典藏' },
  creative: { role: 'fubing_open_bookbox', name: '西山雅集' }
};

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function assetPath(fileName) {
  const safeBasename = /^[^/\\:?#%<>|"\u0000-\u001f\u007f*]+\.(jpg|jpeg|png|webp|avif)$/iu;
  if (!safeBasename.test(fileName) || fileName.startsWith('.') || fileName.trim() !== fileName) throw new Error('素材文件名不符合本地路径规范。');
  return `assets/${encodeURIComponent(fileName)}`;
}

function validateManifest() {
  if (manifest.project_meta.hard_constraints.no_architecture !== true || manifest.gift_boxes.length !== copy.products.length) throw new Error('项目资料与展示结构不一致。');
  const fileNames = new Set();
  const entries = [
    ...manifest.global_assets, ...manifest.supplemental_assets,
    ...manifest.gift_boxes.flatMap(box => trackKeys.flatMap(key => box.directions[key].existing_assets))
  ];
  for (const entry of entries) {
    const fileKey = entry.file_name.toLowerCase();
    const title = copy.assetTitles[entry.role];
    const [width, height] = entry.size;
    if (!title || assets.has(entry.role) || fileNames.has(fileKey) || width < 1 || height < 1) throw new Error('素材角色、文件名或尺寸有误。');
    fileNames.add(fileKey);
    assets.set(entry.role, { ...entry, title, url: assetPath(entry.file_name), ratio: width / height });
    if (entry.asset_id) {
      if (replacementIds.has(entry.asset_id)) throw new Error('素材替换编号重复。');
      replacementIds.set(entry.asset_id, entry.role);
    }
  }
  if (assets.size !== 38 || replacementIds.size !== 8) throw new Error('素材数量与终稿不一致。');
}

function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"/></svg>`;
}

function art(name, className = '') {
  return `<svg class="${className}" aria-hidden="true"><use href="#${name}"/></svg>`;
}

function imageTag(asset, eager = false) {
  return `<img src="${escapeHTML(asset.url)}" alt="${escapeHTML(asset.title)}" data-role="${escapeHTML(asset.role)}"${eager ? '' : ' loading="lazy"'} decoding="async">`;
}

function mediaButton(asset, eager = false) {
  return `<button type="button" class="media-button" data-media="${escapeHTML(asset.role)}" aria-label="查看大图：${escapeHTML(asset.title)}">${imageTag(asset, eager)}<span class="zoom-mark" aria-hidden="true">${icon('expand')}</span></button>`;
}

function figure(role, { printed = false, brief = false, className = '', caption = '' } = {}) {
  const asset = assets.get(role);
  if (!asset) throw new Error(`图片角色未找到：${role}`);
  const image = printed ? `<div class="print-image">${imageTag(asset, true)}</div>` : mediaButton(asset);
  return `<figure class="asset ${className}" style="--image-ratio:${asset.ratio.toFixed(4)}">${image}<figcaption class="asset-caption"><strong>${escapeHTML(caption || asset.title)}</strong>${brief ? '' : `<small>${escapeHTML(asset.note)}</small>`}</figcaption></figure>`;
}

function clipboardButton(value, label, className = '') {
  return `<button type="button" class="${className}" data-copy="${escapeHTML(value)}" aria-label="复制 ${escapeHTML(value)}">${label}</button>`;
}

function sectionHeading(number, title, description) {
  return `<header class="section-header"><h2 id="title-${number}">${title}</h2><p>${description}</p></header>`;
}

function section(number, title, body, classes = '') {
  const theme = classes.includes('product') ? ' data-theme="traditional"' : '';
  return `<section id="section-${number}" class="chapter ${classes}"${theme} aria-labelledby="title-${number}"><div class="shell">${title}${body}</div></section>`;
}

function blockHeading(title, note = '') {
  return `<div class="block-heading"><h3 class="block-title">${title}</h3>${note ? `<p>${note}</p>` : ''}</div>`;
}

function table(caption, heading, rows, className = '') {
  return `<table class="data-table ${className}">${caption ? `<caption>${caption}</caption>` : ''}
    <thead><tr>${heading.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([name, ...cells]) => `<tr><th scope="row">${name}</th>${cells.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

function insights() {
  return `<div class="insight-section">${blockHeading('市场破局洞察')}
    <div class="insight-table"><div class="insight-label"><span>商业痛点</span><span>京西解决方案</span></div>
    ${copy.insights.map(([label, issue, solution]) => `<article><div><h4>${label}</h4><p>${issue}</p></div><p>${solution}</p></article>`).join('')}</div></div>`;
}

function principles() {
  return `<div class="principles">${copy.strategies.map(({ glyph, title, body }) => `
    <article class="principle"><span class="principle-glyph" aria-hidden="true">${glyph}</span><h3>${title}</h3><p>${body}</p></article>`).join('')}
  </div>`;
}

function trackKicker(key) {
  const track = copy.tracks[key];
  return `Track ${track.mark} · ${track.name}`;
}

function comparison() {
  return `<div class="track-comparison">${trackKeys.map(key => {
    const track = copy.tracks[key];
    const details = [['目标人群', track.people], ['情绪价值', track.value], ['核心工艺', track.craft]];
    return `<article class="track-summary ${key === 'cultural_creative' ? 'creative' : 'traditional'}">
      <p class="track-kicker">${trackKicker(key)}</p><h4>${track.title}</h4><dl>${details.map(([term, definition]) => `<div><dt>${term}</dt><dd>${definition}</dd></div>`).join('')}</dl>
    </article>`;
  }).join('')}</div>`;
}

function crosslinkPrices(printed) {
  return `<ul class="price-crosslink" aria-label="客单价梯队">${copy.bundles.map(({ title, price }) => {
    const content = `<span>${title}</span><strong>¥${price}</strong>`;
    return `<li>${printed ? `<span class="print-crosslink">${content}</span>` : `<a href="#section-08">${content}</a>`}</li>`;
  }).join('')}</ul>`;
}

function printCMYK(hex) {
  const [r, g, b] = hex.slice(1).match(/../g).map(part => parseInt(part, 16) / 255);
  const k = 1 - Math.max(r, g, b);
  if (k === 1) return '0, 0, 0, 100';
  return [(1-r-k)/(1-k), (1-g-k)/(1-k), (1-b-k)/(1-k), k].map(c => Math.round(c * 100)).join(', ');
}

function swatches(printed = false) {
  return `<div class="palette">${trackKeys.map(key => {
    const traditional = key === 'traditional';
    const colors = manifest.color_tokens[traditional ? 'track_traditional' : 'track_cultural_creative'];
    const palette = copy.palette[key];
    const rows = traditional ? [palette] : [[palette[0], palette[2], palette[4]], [palette[1], palette[3], palette[5], palette[6]]];
    return `<div class="palette-track ${traditional ? 'traditional' : 'creative'}"><h4>${trackKicker(key)}</h4>
      ${rows.map(row => `<div class="swatches" style="--swatch-cols:${row.length}">${row.map(color => {
        const hex = color.hex || colors[color.token];
        if (!/^#[0-9A-F]{6}$/i.test(hex)) throw new Error(`色板配置有误：${color.name}`);
        const ink = ['#B7CDBF', '#D8E4DC', '#F5F0E6', '#C4A484', '#E89FA3', '#C59B27', '#D4AF37'].includes(hex) ? '#3b2c21' : '#ffefdc';
        const cmyk = color.cmyk || printCMYK(hex);
        const process = `<abbr title="${color.cmyk ? '标准印刷值' : '建议印刷值'}">CMYK ${cmyk}</abbr>`;
        const values = printed ? `<span>${hex}</span><span>${process}</span>` : clipboardButton(hex, hex) + clipboardButton(cmyk, process);
        return `<article class="swatch" style="--swatch:${hex};--swatch-ink:${ink}">
          ${printed ? '<div class="swatch-color"></div>' : clipboardButton(hex, icon('copy'), 'swatch-color')}
          <div class="swatch-body"><h5>${color.name}</h5><p>${color.use}</p><div class="swatch-actions">${values}</div></div></article>`;
      }).join('')}</div>`).join('')}</div>`;
  }).join('')}</div>`;
}

function typeSamples() {
  return `<div class="type-samples">
    <div class="type-sample"><b>题签 · 书法</b><span class="type-kai">器物纳福</span><b>封面、礼盒题字与题跋</b></div>
    <div class="type-sample"><b>标题 · 宋体</b><span class="type-song">山水有味</span><b>建议字距 0.15–0.25em</b></div>
    <div class="type-sample type-sample-vertical"><b>辅助信息 · 衬线数字</b><span class="type-latin">2027 / Dingwei</span><span class="type-vertical">福到石景山</span><b>年份、规格、价格与竖排落款</b></div>
  </div>`;
}

function seals() {
  const specs = [
    ['jingxi', '京西', '朱文方印 · 系列落款'], ['fu', '福', '鎏金圆印 · 福饼与年俗'],
    ['taste', '山水有味', '白文长印 · 京味食材图谱'], ['yang', '丁未吉羊', '生肖限定印 · 羊年全系列']
  ];
  return `<div class="seal-list">${specs.map(([id, name, note]) => `<figure class="seal-spec">${art(`seal-${id}`)}<strong>${name}</strong><p>${note}</p></figure>`).join('')}</div>`;
}

function materials(printed = false) {
  return `<div class="material-spread">${figure('material_board', { printed, brief: true, className: 'material-photo' })}
    ${table('', ['部位', '传统方向', '文化创意方向'], copy.materials, 'matrix')}</div>`;
}

function motifRule() {
  return '<div class="motif-rule"><strong>零建筑元素</strong><p>用京西风物、吉羊、器物与回纹建立可延展的礼盒识别。</p></div>';
}

function motifGallery(printed = false) {
  const details = [
    ['outer_box_kraft_peach_emboss', '山桃细线烫金', 'peach'], ['goat_illustration_source_a', '吉羊工笔与祥云', 'goat'],
    ['inner_lid_botanical_story', '八宝食材图鉴', 'food'], ['pattern_tiles', '回纹压印', 'key']
  ];
  return `<div class="motif-spread"><div class="motif-plates">
    ${figure('pattern_tiles', { printed, brief: true, className: 'full-pattern' })}
    <div class="motif-details">${details.map(([role, caption, crop]) => figure(role, { printed, brief: true, caption, className: `detail-crop crop-${crop}` })).join('')}</div>
    </div><div class="motif-notes">${copy.patterns.map(({ name, items }) => `<article><h3>${name}</h3>${items.map(([term, details]) => `<p><strong>${term}</strong> ${details}</p>`).join('')}</article>`).join('')}</div></div>`;
}

function skuList(box) {
  return `<ul class="sku-list" aria-label="礼盒配置">${box.sku_contents.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>`;
}

function cakeForms(printed = false) {
  return `<div class="product-shared cake-shared">${figure('fubing_form_drawing', { printed, brief: true, className: 'cake-plate' })}
    <div class="forms-grid">${copy.cakeForms.map(({ title, hue, shape, meaning }) => `<article class="form-item ${hue}"><h4>${title}</h4><p>${shape} × 2</p><p>${meaning}</p></article>`).join('')}</div>
  </div>`;
}

function bucketEngineering(printed = false) {
  return `<div class="product-shared product-engineering">${figure('couplet_comparison_master_sheet', { printed, brief: true, className: 'engineering-master' })}
    <div class="engineering-tables">${table('汇报尺寸', ['方向', '上联 / 下联', '横批', '福字'], copy.coupletMeasures, 'measure-table')}
    <p class="engineering-note">尺寸按毫米取整，精确刀版见工程稿。</p>
    ${table('吉庆文案与适用场景', ['横批', '上联', '下联', '场景推荐', '寓意'], copy.coupletLines, 'couplet-matrix')}</div></div>`;
}

function commercial(brief) {
  return `<div class="commercial-strip"><div><span>建议零售价</span><strong class="retail">¥${brief.retail}</strong><small> / 套</small></div>
    <div><span>目标采购渠道</span><p>${brief.procurement}</p></div><div><span>B 端定制接口</span><p>${brief.custom}</p></div></div>`;
}

function openingRitual() {
  return `<div class="ritual"><h4>开盒三步</h4><ol>${copy.opening.map(([name, text]) => `<li><strong>${name}</strong><p>${text}</p></li>`).join('')}</ol></div>`;
}

function flowGroup(group) {
  const colCount = Math.min(group.entries.length, 4);
  return `<section class="flow-group"><header class="flow-header"><h4>${group.title}</h4><p>${group.text}</p></header>
    <div class="asset-grid" data-count="${group.entries.length}" style="--columns:${colCount}">${group.entries.map(role => figure(role, { className: role.startsWith('couplet_engineering') ? 'engineering-banner' : '' })).join('')}</div></section>`;
}

function trackCopy(key, brief, direction) {
  return `<div class="lead-copy"><p class="track-kicker">${trackKicker(key)} · ${copy.tracks[key].title}</p><h3>${escapeHTML(direction.title)}</h3>
    <p>${brief.idea}</p><p class="pitch">${brief.pitch}</p>
    <dl><div><dt>盒型工艺</dt><dd>${brief.craft}</dd></div><div><dt>礼赠场景</dt><dd>${escapeHTML(direction.positioning)}</dd></div></dl></div>`;
}

function visualComparison(brief) {
  const [design, result, designName, resultName] = brief.comparison;
  return `<section class="visual-comparison" aria-label="设计稿与实物效果对照"><header>
    <div><p class="track-kicker">设计稿 ↔ 实物效果</p><h4>从图稿到器物</h4></div>
    <div class="comparison-controls" role="group" aria-label="选择对照画面">
      <button type="button" data-view-switch="0" aria-pressed="true">${designName}</button>
      <button type="button" data-view-switch="1" aria-pressed="false">${resultName}</button>
    </div></header>
    <div data-view="0">${figure(design, { brief: true, className: design.startsWith('couplet_') ? 'engineering-banner' : design === 'fubing_form_drawing' ? 'cake-plate' : '' })}</div>
    <div data-view="1" hidden>${figure(result, { brief: true })}</div></section>`;
}

function productPanel(product, box, key) {
  const brief = product[key];
  const id = `panel-${product.number}-${copy.tracks[key].mark}`;
  const theme = key === 'traditional' ? 'traditional' : 'creative';
  return `<div id="${id}" class="track-panel ${theme}" role="tabpanel" tabindex="0" aria-labelledby="tab-${id}"${key === 'traditional' ? '' : ' hidden'}>
    <div class="track-lead">${figure(brief.hero, { brief: true })}${trackCopy(key, brief, box.directions[key])}</div>
    ${commercial(brief)}${product.number === '06' && key === 'cultural_creative' ? openingRitual() : ''}${visualComparison(brief)}
    <div class="product-flow">${brief.groups.map(flowGroup).join('')}</div></div>`;
}

function productSection(product, index) {
  const box = manifest.gift_boxes[index];
  const tabs = trackKeys.map(key => {
    const track = copy.tracks[key];
    const id = `panel-${product.number}-${track.mark}`;
    return `<button type="button" role="tab" class="track-tab" id="tab-${id}" aria-controls="${id}" aria-selected="${key === 'traditional'}" tabindex="${key === 'traditional' ? '0' : '-1'}" data-key="${key}">
      <span class="track-letter" aria-hidden="true">${track.mark}</span><span><b>${track.name}</b><small>${track.title}</small></span></button>`;
  }).join('');
  const shared = index === 1 ? cakeForms() : index === 2 ? bucketEngineering() : '';
  const title = sectionHeading(product.number, product.name, `${product.subtitle}<br>${product.common}`);
  return section(product.number, title, `${skuList(box)}${shared}<div class="track-tabs" role="tablist" aria-label="${product.name}双轨方向">${tabs}</div>${trackKeys.map(key => productPanel(product, box, key)).join('')}`, 'product');
}

function bundleCards() {
  return `<div class="bundle-grid">${copy.bundles.map(({ title, price, contents, audience, hue }) => `<article class="bundle ${hue}">
    <h3>${title}</h3><p class="bundle-price">¥${price}<span>目标客单价</span></p><p>${contents}</p><p class="bundle-audience">${audience}</p>
  </article>`).join('')}</div>`;
}

function activation() {
  return `<div class="marketing-activation">
    <section class="enterprise-block"><h3>B 端企业定制权益</h3><div class="enterprise-options">${copy.enterprise.map(([min, unit, benefit]) => `<div><p><strong>${min}</strong> <span>${unit}</span></p><p>${benefit}</p></div>`).join('')}</div></section>
    <section class="activation-flow"><h3>传播与发售节奏</h3><ol class="timeline">${copy.timeline.map(({ when, title, text }) => `<li class="timeline-step"><time>${when}</time><h4>${title}</h4><p>${text}</p></li>`).join('')}</ol></section>
    <div class="activation-bottom"><section><h4>开箱话题</h4><ul class="topic-list">${copy.topics.map(topic => `<li>${topic}</li>`).join('')}</ul></section>
    <section><h4>快闪茶席动线</h4><ol class="tea-route">${copy.teaRoute.map(step => `<li>${step}</li>`).join('')}</ol></section></div>
  </div>`;
}

function strategyBlocks(printed) {
  return `${insights()}<div class="method-section">${blockHeading('形 · 神 · 意')}${principles()}</div>
    <div class="strategy-comparison">${blockHeading('双轨礼赠定位')}${comparison()}${crosslinkPrices(printed)}</div>`;
}

function renderProposal() {
  const strategy = section('02', sectionHeading('02', '把京西风物做成礼器', '山桃、吉羊与本草是京西的识别，开盒、品尝与留用让这套识别延伸到礼赠之后。'), strategyBlocks(false), 'strategy');
  const vi = section('03', sectionHeading('03', '一色一印，见京西', '用朱红与泥金表达礼仪，以石青和宣白留出日常的呼吸感。'), `<div class="vi-layout">
    <div>${blockHeading('双轨色板', '点击色块或数值复制')}${swatches()}</div>
    <div>${blockHeading('字体与竖排样张')}${typeSamples()}</div><div>${blockHeading('四枚金石印')}${seals()}</div><div>${blockHeading('纸张与工艺矩阵')}${materials()}</div></div>`, 'vi');
  const motifs = section('04', sectionHeading('04', '京西风物四库', '从纹样母版到烫金、压印与内盖图鉴，纹样各有落处。'), motifRule() + motifGallery(), 'motifs');
  const gtm = section('08', sectionHeading('08', '从开盒到上茶席', '三档礼赠组合承接集采预售、线上开箱与文旅茶席成交。'), `${figure('family_tea_table', { brief: true, className: 'closing-photo' })}${bundleCards()}${activation()}`, 'marketing');
  byId('chapters').innerHTML = strategy + vi + motifs + copy.products.map(productSection).join('') + gtm;
}

function renderPrintCover(theme) {
  const current = coverArt[theme];
  return `<div class="print-cover-art ${theme === 'creative' ? 'creative' : ''}">
    <div class="print-cover-title"><div><p class="eyebrow">二〇二七 · 丁未羊年</p><h1>京西岁华<br><span>器物纳福</span></h1>
    <p class="print-cover-subtitle">京西有惊喜 · 福到石景山</p></div>${art('seal-yang', 'print-cover-seal')}</div>
    <div class="print-cover-photo">${imageTag(assets.get(current.role), true)}</div>
    <div class="print-cover-foot"><span>2027 羊年文创礼盒商业提案</span><span>${current.name} · ${copy.assetTitles[current.role]}</span></div>
  </div>`;
}

function plate(role, className = '') {
  return figure(role, { printed: true, brief: true, className });
}

function printedProductGallery(index, key) {
  if (index === 0 && key === 'traditional') {
    return `<div class="sauce-bento">${plate('design_hero_wood_box', 'hero-plate')}
      <div class="stack">${plate('inner_unit_pickles')}${plate('inner_unit_mushroom_sauce')}</div></div>
      <div class="print-secondary"><h4>从盒身迭代到双格装配</h4><div class="mini-run">${['variant_white_embossed_box', 'variant_palace_red_mailer', 'inner_structure_baseline'].map(role => plate(role)).join('')}</div>
      <p>胡桃木纹承托朱红烫金，与藏青双格内托形成开盒层次。双格分别陈列两袋酱菜和一盒香菇酱。</p></div>`;
  }
  if (index === 0) {
    return `<div class="sauce-green-hero">${plate('outer_box_celadon_illustration')}${plate('sauce_tasting_card')}</div>
      <div class="sauce-green-detail">${plate('sauce_inner_finish')}${plate('inner_lid_botanical_story')}</div>
      <p class="print-craft-note">八宝食材图鉴由盒面延伸到内盖。宣纸赏味卡带走两种搭配灵感：香菇酱拌意面、八宝酱菜配茶泡饭。</p>`;
  }
  if (index === 1 && key === 'traditional') {
    return `<div class="fubing-traditional-bento">${plate('outer_box_kraft_peach_emboss')}${plate('outer_box_red_gold_drawer')}
      <aside class="craft-aside"><h4>工艺解剖</h4><p><strong>山桃浮雕</strong> 牛皮原纸、局部击凸与细线烫金。</p><p><strong>抽屉套盒</strong> 红金拼色外裱，米白六宫格内托。</p><p><strong>糕点造型</strong> 三式各两枚，半透明硫酸纸托。</p></aside>
      </div><div class="fubing-inner-run">${plate('inner_grid_detail_embossed')}${plate('inner_grid_detail_topdown')}</div>`;
  }
  if (index === 1) {
    return `<div class="fubing-creative-bento">${plate('outer_box_teal_gold', 'portrait-hero')}
      <div class="stack">${openingRitual()}${plate('fubing_open_bookbox')}</div></div>
      <div class="reuse-note"><div><h4>饭后留一件小器物</h4><p>取下格栅，石青盒转为桌面收纳匣；镂空山桃花书签随书留存。</p></div>
      <div><h4>从茶席到伴手礼</h4><p>六枚福饼适合茶席分享与都市互赠。盒外竖排金字和盒内透光细节保持同一套石青气质。</p></div></div>`;
  }
  const traditional = key === 'traditional';
  const engineeringRole = traditional ? 'couplet_engineering_layout' : 'couplet_engineering_layout_calligraphy';
  const hero = traditional ? 'couplet_physical_velvet_render' : 'couplet_physical_pearl_paper';
  const ensemble = traditional ? 'bucket_velvet_set' : 'bucket_pearl_set';
  const envelopes = traditional ? ['red_envelope_flat_art', 'red_envelope_physical_scene'] : ['red_envelope_fruit_flat', 'red_envelope_fruit_scene'];
  const collection = traditional
    ? ['bucket_hero_nafu', 'bucket_duo_set', 'goat_illustration_source_a', 'goat_illustration_source_b']
    : ['bucket_hero_calligraphy', 'bucket_reference_benchmark', 'red_envelope_pun_reference'];
  return `${plate(engineeringRole, 'engineering-banner')}<div class="bucket-bento">${plate(hero, 'tall-couplet')}
    <div class="stack">${plate(ensemble)}<div class="envelope-run">${envelopes.map(role => plate(role)).join('')}</div></div>
    </div><div class="bucket-run" style="--plate-count:${collection.length}">${collection.map(role => plate(role)).join('')}</div>`;
}

function printProduct(index, key) {
  const product = copy.products[index];
  const box = manifest.gift_boxes[index];
  const brief = product[key];
  const traditional = key === 'traditional';
  const theme = traditional ? 'traditional' : 'creative';
  const shared = index === 1 && traditional ? cakeForms(true) : '';
  const designNote = index === 2 && !traditional ? brief.craft : brief.idea;
  return {
    title: box.directions[key].title,
    className: `printed-product product-${index + 1} ${theme}`,
    html: `<div class="print-product-intro"><span class="track-kicker">${trackKicker(key)}</span><p>${designNote}</p></div>
      ${commercial(brief)}${shared}${printedProductGallery(index, key)}`
  };
}

function renderPrintBook(theme) {
  const strategy = { title: '把京西风物做成礼器', className: 'printed-strategy', html: strategyBlocks(true) };
  const viPalette = { title: '双轨色板与字样', className: 'printed-vi', html: `${swatches(true)}<div class="print-type">${blockHeading('字体层级与竖排样张')}${typeSamples()}</div>` };
  const viMaterial = { title: '纸张、工艺与金石印', className: 'printed-vi', html: `${materials(true)}<div class="print-seals">${seals()}</div>` };
  const patterns = { title: '京西风物四库', className: 'printed-motifs', html: motifRule() + motifGallery(true) };
  const engineering = { title: '工程总图与吉庆文案', className: 'printed-engineering', html: skuList(manifest.gift_boxes[2]) + bucketEngineering(true) };
  const gtm = { title: '从开盒到上茶席', className: 'printed-marketing', html: `${plate('family_tea_table', 'closing-photo')}${bundleCards()}${activation()}` };
  const pages = [strategy, viPalette, viMaterial, patterns, printProduct(0, trackKeys[0]), printProduct(0, trackKeys[1]), printProduct(1, trackKeys[0]), printProduct(1, trackKeys[1]), engineering, printProduct(2, trackKeys[0]), printProduct(2, trackKeys[1]), gtm];
  byId('print-book').innerHTML = `<section class="print-page print-cover" data-page="1">${renderPrintCover(theme)}</section>` + pages.map(({ title, html, className }, index) => `<section class="print-page ${className}" data-page="${index + 2}">
    <header class="print-heading"><h2>${title}</h2></header>
    <div class="page-content">${html}</div>
    <footer class="print-folio">京西有惊喜 · 福到石景山</footer>
  </section>`).join('');
}

let coverMode = 'traditional';

function selectCover(theme) {
  coverMode = theme;
  const cover = byId('section-01');
  const variant = coverArt[theme];
  const asset = assets.get(variant.role);
  const coverFigure = byId('cover-figure');
  if (!coverFigure.firstElementChild) {
    coverFigure.innerHTML = Object.entries(coverArt).map(([name, entry]) => `<div data-cover-photo="${name}"${name === theme ? '' : ' hidden'}>${mediaButton(assets.get(entry.role), true)}</div>`).join('');
  }
  for (const photo of coverFigure.querySelectorAll('[data-cover-photo]')) photo.hidden = photo.dataset.coverPhoto !== theme;
  cover.classList.toggle('cover-creative', theme === 'creative');
  cover.classList.toggle('cover-traditional', theme === 'traditional');
  cover.querySelectorAll('[data-cover]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.cover === theme)));
  byId('cover-track-name').textContent = variant.name;
  byId('cover-art-name').textContent = asset.title;
  const printCover = byId('print-book').querySelector('.print-cover');
  if (printCover) printCover.innerHTML = renderPrintCover(theme);
}

function selectTrack(tab, focus = false) {
  const list = tab.closest('[role="tablist"]');
  list.closest('.product').dataset.theme = tab.dataset.key;
  for (const button of list.querySelectorAll('[role="tab"]')) {
    const selected = button === tab;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
    byId(button.getAttribute('aria-controls')).hidden = !selected;
  }
  const panel = byId(tab.getAttribute('aria-controls'));
  panel.classList.remove('entering');
  requestAnimationFrame(() => panel.classList.add('entering'));
  if (focus) tab.focus();
}

function trackKeyboard(event) {
  if (!event.target.matches('.track-tab') || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  const buttons = [...event.target.closest('.track-tabs').querySelectorAll('.track-tab')];
  const index = buttons.indexOf(event.target);
  const next = { ArrowLeft: (index + buttons.length - 1) % buttons.length, ArrowRight: (index + 1) % buttons.length, Home: 0, End: buttons.length - 1 }[event.key];
  selectTrack(buttons[next], true);
}

function startChapterTracking() {
  const nav = document.querySelector('.chapter-nav');
  const rail = document.querySelector('.chapter-links');
  const side = byId('pitch-rail');
  const switcher = byId('pitch-button');
  const links = [...rail.querySelectorAll('a')];
  const sections = links.map(link => document.querySelector(link.hash));
  let active = 0;
  let jumpTimer;
  let deliberateJump = false;
  let queued = false;

  side.innerHTML = links.map((link, index) => `<a href="${link.hash}" data-page-index="${index}" aria-label="${link.innerText.trim()}">${link.innerHTML}</a>`).join('');
  const sideLinks = [...side.querySelectorAll('a')];
  function select(index) {
    [links, sideLinks].forEach(list => {
      list[active].removeAttribute('aria-current');
      list[index].setAttribute('aria-current', 'location');
    });
    active = index;
    if (rail.scrollWidth > rail.clientWidth) {
      const link = links[index].getBoundingClientRect();
      const frame = rail.getBoundingClientRect();
      if (link.left < frame.left || link.right > frame.right) rail.scrollLeft += link.left - frame.left - 8;
    }
  }
  function update() {
    queued = false;
    if (deliberateJump) return;
    const barHeight = document.querySelector('.masthead').offsetHeight + nav.offsetHeight;
    let index = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top < barHeight + 95) index = i;
    });
    if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4) index = sections.length - 1;
    select(index);
  }
  function queueUpdate() {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  }
  function jump(index) {
    deliberateJump = true;
    clearTimeout(jumpTimer);
    select(index);
    sections[index].scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    jumpTimer = setTimeout(() => { deliberateJump = false; update(); }, 680);
  }
  function pitch() {
    const enabled = document.body.classList.toggle('pitch-mode');
    side.hidden = !enabled;
    switcher.setAttribute('aria-pressed', String(enabled));
    switcher.firstChild.textContent = enabled ? '退出演示 ' : '净版演示 ';
    queueUpdate();
  }
  switcher.addEventListener('click', pitch);
  side.addEventListener('click', event => {
    const link = event.target.closest('a[data-page-index]');
    if (!link) return;
    event.preventDefault();
    jump(Number(link.dataset.pageIndex));
  });
  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || document.querySelector('dialog[open]') ||
        event.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
    if (event.key.toLowerCase() === 'p' && !event.repeat) { event.preventDefault(); pitch(); return; }
    if (side.hidden) return;
    const step = { ArrowDown: 1, ArrowRight: 1, PageDown: 1, ArrowUp: -1, ArrowLeft: -1, PageUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    jump(Math.max(0, Math.min(sections.length - 1, active + step)));
  });
  window.addEventListener('scroll', queueUpdate, { passive: true });
  window.addEventListener('resize', queueUpdate);
  update();
}

let toastTimer;

function announce(text) {
  const toast = byId('toast');
  toast.textContent = text;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2300);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const active = document.activeElement;
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;left:-100vw;top:0;';
    (active.closest('dialog') || document.body).append(field);
    field.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    } finally {
      field.remove();
      active.focus({ preventScroll: true });
    }
    return copied;
  }
}

const gallery = { list: [], index: 0 };

function openLightbox(button) {
  const role = button.dataset.media;
  const scope = button.closest('.track-panel, .product-shared, .cover, .pending-frame') || button.closest('section');
  const visible = [...scope.querySelectorAll('[data-media]')].filter(item => !item.disabled && item.getClientRects().length > 0);
  gallery.list = [...new Set(visible.map(item => item.dataset.media))];
  gallery.index = gallery.list.indexOf(role);
  if (gallery.index < 0) return;
  byId('lightbox').showModal();
  drawLightbox();
  byId('lightbox').querySelector('[data-close-dialog]').focus();
}

function drawLightbox() {
  const role = gallery.list[gallery.index];
  const asset = assets.get(role);
  const img = byId('lightbox-img');
  img.hidden = false;
  img.alt = asset.title;
  img.src = asset.url;
  img.parentElement.style.setProperty('--image-ratio', asset.ratio);
  byId('lightbox-title').textContent = asset.title;
  byId('lightbox-caption').textContent = asset.note;
  byId('lightbox-counter').textContent = `${gallery.index + 1} / ${gallery.list.length}`;
  byId('lightbox-prev').disabled = gallery.index === 0;
  byId('lightbox-next').disabled = gallery.index === gallery.list.length - 1;
  setZoom(false);
}

function moveLightbox(delta) {
  const next = gallery.index + delta;
  if (next >= 0 && next < gallery.list.length) {
    gallery.index = next;
    drawLightbox();
  }
}

function setZoom(zoomed) {
  const button = byId('lightbox-zoom');
  const stage = byId('lightbox-stage');
  const img = byId('lightbox-img');
  button.setAttribute('aria-pressed', String(zoomed));
  button.textContent = zoomed ? '适合窗口' : '放大细节';
  const imageRatio = img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1;
  const displayedWidth = Math.min(stage.clientWidth - 16, (stage.clientHeight - 16) * imageRatio);
  stage.style.setProperty('--zoom-width', `${Math.max(stage.clientWidth, displayedWidth * 1.75, img.naturalWidth)}px`);
  stage.classList.toggle('is-zoomed', zoomed);
  if (!zoomed) stage.scrollTo(0, 0);
}

function handleImageError(event) {
  const img = event.target;
  if (!(img instanceof HTMLImageElement)) return;
  if (img.id === 'lightbox-img') {
    img.hidden = true;
    byId('lightbox-caption').textContent = '图片暂时无法加载。请查看资产校验清单。';
    return;
  }
  const frame = img.closest('.media-button, .print-image, .motif-visual, .print-cover-photo');
  if (!frame) return;
  frame.classList.add('media-missing');
  const label = document.createElement('span');
  label.className = 'missing-label';
  label.textContent = `图片无法加载：${img.alt}`;
  frame.replaceChildren(label);
  if (frame instanceof HTMLButtonElement) frame.disabled = true;
}

function useUpload(id, blob, ratio) {
  const role = replacementIds.get(id);
  const asset = assets.get(role);
  const previous = uploads.get(id);
  asset.url = URL.createObjectURL(blob);
  if (ratio > 0) asset.ratio = ratio;
  uploads.set(id, asset.url);
  for (const image of document.querySelectorAll(`img[data-role="${role}"]`)) {
    image.src = asset.url;
    image.closest('.asset')?.style.setProperty('--image-ratio', asset.ratio);
  }
  if (previous) URL.revokeObjectURL(previous);
}

let dbSession;

function database() {
  if (!dbSession) {
    dbSession = new Promise((resolve, reject) => {
      const request = indexedDB.open('xishan-proposal-2027-v2', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('replacements');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error('asset storage blocked'));
    });
  }
  return dbSession;
}

async function restoreUploads() {
  try {
    const db = await database();
    const records = await new Promise((resolve, reject) => {
      const request = db.transaction('replacements').objectStore('replacements').getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    for (const { id, blob, ratio } of records) {
      if (replacementIds.has(id) && blob instanceof Blob && !uploads.has(id)) useUpload(id, blob, ratio);
    }
  } catch {
    // The proposal and in-session replacement still work with local storage disabled.
  }
}

async function saveUploads(records) {
  const db = await database();
  await new Promise((resolve, reject) => {
    const transaction = db.transaction('replacements', 'readwrite');
    transaction.oncomplete = resolve;
    transaction.onabort = () => reject(transaction.error);
    transaction.onerror = () => reject(transaction.error);
    const store = transaction.objectStore('replacements');
    records.forEach(record => store.put(record, record.id));
  });
}

function renderImportList() {
  byId('import-list').innerHTML = [...replacementIds.entries()].map(([id, role]) => `<li>
    <span>${escapeHTML(assets.get(role).title)}</span>
    <span class="import-tick">${uploads.has(id) ? '已替换' : '随包素材'}</span></li>`).join('');
}

async function isRaster(file, extension) {
  const header = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  const ascii = start => String.fromCharCode(...header.slice(start, start + 4));
  const match = {
    jpg: header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff,
    png: header[0] === 0x89 && ascii(1).startsWith('PNG'),
    webp: ascii(0) === 'RIFF' && ascii(8) === 'WEBP',
    avif: ascii(4) === 'ftyp'
  };
  if (!match[extension === 'jpeg' ? 'jpg' : extension]) return false;
  const probe = new Image();
  probe.src = URL.createObjectURL(file);
  try {
    await probe.decode();
    return probe.naturalWidth / probe.naturalHeight;
  } catch {
    return false;
  } finally {
    URL.revokeObjectURL(probe.src);
  }
}

async function importFiles(files) {
  if (!files.length) return;
  const status = byId('import-status');
  const pick = byId('pick-files');
  pick.disabled = true;
  status.textContent = '正在检查图片名称与文件格式。';
  const accepted = [];
  const skipped = [];
  const seen = new Set();
  try {
    for (const file of files) {
      const match = /^(GEN_[A-Z0-9_]+)\.(jpg|jpeg|png|webp|avif)$/i.exec(file.name);
      const id = match?.[1].toUpperCase();
      const ratio = id && replacementIds.has(id) && !seen.has(id) ? await isRaster(file, match[2].toLowerCase()) : 0;
      if (!ratio) {
        skipped.push(file);
        continue;
      }
      seen.add(id);
      accepted.push({ id, blob: file, ratio });
      useUpload(id, file, ratio);
    }
    let detail = accepted.length ? `已导入 ${accepted.length} 张。` : '请选择文件名与资产 ID 对应的有效图片。';
    if (accepted.length) {
      try {
        await saveUploads(accepted);
      } catch {
        detail += '当前浏览器存储不可用，画稿仅在本次打开期间保留。';
      }
    }
    if (skipped.length) detail += `有 ${skipped.length} 个文件未匹配，请核对名称、扩展名及文件内容。`;
    status.textContent = detail;
    renderImportList();
  } finally {
    pick.disabled = false;
    byId('pending-files').value = '';
  }
}

async function exportProposal(uploadsReady) {
  const button = byId('print-button');
  button.disabled = true;
  button.querySelector('span').textContent = '准备打印';
  try {
    await uploadsReady;
    const imgReady = [...byId('print-book').querySelectorAll('img')].map(img => img.decode());
    await Promise.allSettled([document.fonts.ready, ...imgReady]);
    window.print();
  } finally {
    button.disabled = false;
    button.querySelector('span').textContent = '导出 PDF';
  }
}

function connectInteractions(uploadsReady) {
  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.matches('[data-cover]') && button.dataset.cover !== coverMode) {
      selectCover(button.dataset.cover);
      button.focus({ preventScroll: true });
    } else if (button.matches('.track-tab')) selectTrack(button);
    else if (button.matches('[data-view-switch]')) {
      const panel = button.closest('.visual-comparison');
      for (const control of panel.querySelectorAll('[data-view-switch]')) control.setAttribute('aria-pressed', String(control === button));
      for (const view of panel.querySelectorAll('[data-view]')) view.hidden = view.dataset.view !== button.dataset.viewSwitch;
    }
    else if (button.matches('[data-media]')) openLightbox(button);
    else if (button.matches('[data-copy]')) {
      copyText(button.dataset.copy).then(copied => {
        const message = copied ? `已复制 ${button.dataset.copy}` : `可手动复制 ${button.dataset.copy}`;
        if (button.closest('#import-dialog')) byId('import-status').textContent = message;
        else announce(message);
      });
    } else if (button.matches('[data-close-dialog]')) button.closest('dialog').close();
  });
  document.addEventListener('keydown', trackKeyboard);
  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('click', event => {
      if (event.target === dialog) {
        const rc = dialog.getBoundingClientRect();
        if (event.clientX < rc.left || event.clientX > rc.right || event.clientY < rc.top || event.clientY > rc.bottom) dialog.close();
      }
    });
  }
  byId('lightbox').addEventListener('keydown', event => {
    if (byId('lightbox-stage').classList.contains('is-zoomed')) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      moveLightbox(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  byId('lightbox-zoom').addEventListener('click', event => setZoom(event.currentTarget.getAttribute('aria-pressed') !== 'true'));
  byId('lightbox-next').addEventListener('click', () => moveLightbox(1));
  byId('lightbox-prev').addEventListener('click', () => moveLightbox(-1));
  byId('show-import').addEventListener('click', () => {
    renderImportList();
    byId('import-dialog').showModal();
  });
  byId('pick-files').addEventListener('click', () => byId('pending-files').click());
  byId('pending-files').addEventListener('change', event => {
    importFiles([...event.target.files]).catch(() => {
      byId('import-status').textContent = '读取图片时遇到问题，请重新选择。';
    });
  });
  byId('print-button').addEventListener('click', () => exportProposal(uploadsReady));
}

try {
  validateManifest();
  document.addEventListener('error', handleImageError, true);
  renderProposal();
  renderPrintBook(coverMode);
  selectCover(coverMode);
  const uploadsReady = restoreUploads();
  connectInteractions(uploadsReady);
  startChapterTracking();
} catch (error) {
  const failure = document.createElement('p');
  failure.className = 'shell';
  failure.textContent = `提案资料无法载入。请确认完整解压了交付文件。${error.message}`;
  byId('chapters').replaceChildren(failure);
}
