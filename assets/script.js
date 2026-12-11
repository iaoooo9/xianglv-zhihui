// ============ 导航栏滚动效果 ============
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
});

// ============ 平滑滚动（带导航偏移） ============
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ============ 入场动画 ============
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal, .pos-card, .feature-card, .inno-card, .user-card, .step, .mvp-card').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// ============================================================
//  仿小程序 Demo —— 数据
// ============================================================
const routes = [
  {
    id: 'route1', name: '哈尼梯田 · 轻徒步环线', color: '#e56b3f',
    diff: 'easy', theme: 'hiking', km: '8.6 km', climb: '320 m', time: '3.5 h',
    desc: '沿哈尼梯田观景步道环行，一路俯瞰层叠梯田与云海，适合新手与家庭出行。',
    points: ['元阳梯田观景台', '箐口村', '坝达梯田', '多依树观景台'],
    safety: '部分田埂较窄，雨后湿滑，建议穿防滑鞋。'
  },
  {
    id: 'route2', name: '哀牢山 · 原始森林穿越', color: '#4a8bc2',
    diff: 'hard', theme: 'hiking', km: '14.2 km', climb: '980 m', time: '7 h',
    desc: '穿越哀牢山原始森林，途经高山杜鹃与古树群落，适合有经验的徒步爱好者。',
    points: ['嘎洒镇', '石门峡', '陇西世族庄园', '金山垭口'],
    safety: '海拔较高、温差大，需结伴而行并携带补给，避开雨季。'
  },
  {
    id: 'route3', name: '古村落 · 研学文化线', color: '#8a6bb5',
    diff: 'medium', theme: 'study', km: '6.5 km', climb: '180 m', time: '3 h',
    desc: '串联古村寨、传统民居与非遗工坊，边走边学乡土文化与建筑。',
    points: ['团山民居', '朱家花园', '双龙桥', '乡愁书院'],
    safety: '村内道路平缓，适合研学团队分组导览。'
  },
  {
    id: 'route4', name: '梯田日落 · 观景轻线', color: '#6fae7f',
    diff: 'easy', theme: 'landscape', km: '4.0 km', climb: '90 m', time: '2 h',
    desc: '短途观景线，傍晚时分抵达观景台欣赏梯田日落与霞光。',
    points: ['日落观景台', '咖啡庄园', '星空营地'],
    safety: '返程需携带照明工具，注意台阶。'
  }
];

const pois = {
  poi1: { name: '元阳梯田观景台', type: '观景台', color: '#e56b3f', desc: '观赏梯田云海与日出的最佳位置，视野开阔。' },
  poi2: { name: '哀牢山自然保护区', type: '生态区', color: '#4c8a46', desc: '国家级自然保护区，注意遵守禁入边界与防火规定。' },
  poi3: { name: '箐口村哈尼寨', type: '村寨', color: '#e8b53a', desc: '保存完好的哈尼族传统村寨，可体验长街宴与梯田农耕。' },
  poi4: { name: '高山咖啡庄园', type: '咖啡庄园', color: '#4a8bc2', desc: '高海拔精品咖啡种植园，提供采摘体验与手冲品鉴。' },
  poi5: { name: '乡野民宿', type: '民宿', color: '#c96a8b', desc: '梯田边的田园民宿，推窗见景，提供当地特色餐食。' },
  poi6: { name: '特产市集', type: '特产点', color: '#6fae7f', desc: '本地土特产集中售卖点，可购买红米、蜂蜜、野生菌等。' }
};

const landscapes = [
  { emoji: '🌾', name: '元阳红米', type: '特产', desc: '梯田有机红米，口感香糯，非遗农耕产物。' },
  { emoji: '🍯', name: '哀牢山蜂蜜', type: '特产', desc: '高山百花蜜，纯净无添加。' },
  { emoji: '🍄', name: '野生菌干货', type: '特产', desc: '松茸、牛肝菌等云南山珍。' },
  { emoji: '☕', name: '高山咖啡', type: '特产', desc: '高海拔精品咖啡豆，手冲风味佳。' },
  { emoji: '🏡', name: '箐口村哈尼寨', type: '村寨', desc: '哈尼族传统村寨，长街宴体验。' },
  { emoji: '🌅', name: '多依树观景台', type: '景观', desc: '梯田日出云海最佳观赏点。' }
];

const diffMap = { easy: '轻松', medium: '适中', hard: '挑战' };

// ============================================================
//  Tab 切换
// ============================================================
const tabs = document.querySelectorAll('.mini-tab');
const pages = document.querySelectorAll('.mini-page');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    tabs.forEach(t => t.classList.toggle('active', t === tab));
    pages.forEach(p => p.classList.toggle('active', p.dataset.page === target));
  });
});

// ============================================================
//  图层开关（地图页浮动面板）
// ============================================================
const layerFab = document.getElementById('layerFab');
const layerPanel = document.getElementById('layerPanel');

layerFab.addEventListener('click', (e) => {
  e.stopPropagation();
  layerPanel.style.display = layerPanel.style.display === 'none' ? '' : 'none';
});
document.addEventListener('click', () => {
  if (layerPanel.style.display !== 'none') layerPanel.style.display = 'none';
});

const layerMap = {
  routes: 'm-routes',
  pois: 'm-pois',
  eco: 'm-eco',
  elev: 'm-elev'
};
document.querySelectorAll('.mini-layer-panel input').forEach(input => {
  input.addEventListener('change', () => {
    const g = document.getElementById(layerMap[input.dataset.layer]);
    if (g) g.style.display = input.checked ? '' : 'none';
    if (input.dataset.layer === 'elev' && !input.checked) {
      document.getElementById('m-probe').style.display = 'none';
      document.getElementById('mElevTip').style.display = 'none';
    }
  });
});

// ============================================================
//  详情卡片（地图页）
// ============================================================
const miniDetail = document.getElementById('miniDetail');
const miniDetailBody = document.getElementById('miniDetailBody');
const miniDetailClose = document.getElementById('miniDetailClose');

function showRouteDetail(id) {
  const r = routes.find(x => x.id === id);
  if (!r) return;
  document.querySelectorAll('.route-path').forEach(p => {
    p.style.strokeWidth = p.dataset.route === id ? '7' : '4';
    p.style.opacity = p.dataset.route === id ? '1' : '0.45';
  });
  miniDetailBody.innerHTML = `
    <div class="mini-detail-tag">徒步路线 · ${diffMap[r.diff]}</div>
    <div class="mini-detail-title">${r.name}</div>
    <div class="mini-detail-meta">
      <span class="m-item">📍 ${r.km}</span>
      <span class="m-item">⛰ 爬升 ${r.climb}</span>
      <span class="m-item">⏱ ${r.time}</span>
    </div>
    <div class="mini-detail-desc">${r.desc}</div>
    <ul class="mini-detail-list">${r.points.map(p => `<li>${p}</li>`).join('')}</ul>
    <div class="mini-detail-desc" style="margin-top:10px;color:#c96a6a;">⚠️ 安全提示：${r.safety}</div>
    <button class="mini-detail-action" onclick="alert('演示版：定制路线服务即将上线')">定制这条路线 →</button>
  `;
  miniDetail.style.display = 'block';
}

function showPoiDetail(id) {
  const p = pois[id];
  if (!p) return;
  miniDetailBody.innerHTML = `
    <div class="mini-detail-tag">${p.type}</div>
    <div class="mini-detail-title">${p.name}</div>
    <div class="mini-detail-desc">${p.desc}</div>
    <button class="mini-detail-action" onclick="alert('演示版：导览详情即将上线')">查看导览 →</button>
  `;
  miniDetail.style.display = 'block';
}

miniDetailClose.addEventListener('click', () => {
  miniDetail.style.display = 'none';
  resetRouteHighlight();
});
function resetRouteHighlight() {
  document.querySelectorAll('.route-path').forEach(p => { p.style.strokeWidth = '4'; p.style.opacity = '1'; });
}

document.querySelectorAll('.route-path').forEach(p => {
  p.addEventListener('click', (e) => { e.stopPropagation(); showRouteDetail(p.dataset.route); });
});
document.querySelectorAll('.poi-pin').forEach(pin => {
  pin.addEventListener('click', (e) => { e.stopPropagation(); showPoiDetail(pin.dataset.poi); });
});

// ============================================================
//  高程查询（地图页鼠标移动）
// ============================================================
const miniMap = document.getElementById('miniMap');
const miniMapSvg = document.getElementById('miniMapSvg');
const mProbe = document.getElementById('m-probe');
const mProbeDot = document.getElementById('m-probeDot');
const mProbeLine = document.getElementById('m-probeLine');
const mElevTip = document.getElementById('mElevTip');
const mElevTipVal = document.getElementById('mElevTipVal');

function elevAt(y) {
  return Math.round(2400 - (y / 680) * 1100);
}

miniMap.addEventListener('mousemove', (e) => {
  const elevOn = document.querySelector('.mini-layer-panel input[data-layer="elev"]').checked;
  if (!elevOn) return;
  const rect = miniMapSvg.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width * 520;
  const y = (e.clientY - rect.top) / rect.height * 680;
  const cx = Math.max(20, Math.min(500, x));
  const cy = Math.max(20, Math.min(660, y));

  mProbe.style.display = '';
  mProbeDot.setAttribute('cx', cx);
  mProbeDot.setAttribute('cy', cy);
  mProbeLine.setAttribute('x1', cx);
  mProbeLine.setAttribute('y1', cy - 7);
  mProbeLine.setAttribute('x2', cx);
  mProbeLine.setAttribute('y2', cy - 32);

  mElevTipVal.textContent = elevAt(cy).toLocaleString();
  mElevTip.style.display = '';
  mElevTip.style.left = (e.clientX - rect.left) + 'px';
  mElevTip.style.top = (e.clientY - rect.top) + 'px';
});
miniMap.addEventListener('mouseleave', () => {
  mProbe.style.display = 'none';
  mElevTip.style.display = 'none';
});

// ============================================================
//  路线页：列表渲染 + 搜索 + 筛选
// ============================================================
const miniRouteList = document.getElementById('miniRouteList');
const miniRouteSearch = document.getElementById('miniRouteSearch');
let miniDiff = 'all';
let miniTheme = 'all';
let miniSearchText = '';

function renderMiniRoutes() {
  const filtered = routes.filter(r => {
    const d = miniDiff === 'all' || r.diff === miniDiff;
    const t = miniTheme === 'all' || r.theme === miniTheme;
    const s = !miniSearchText || r.name.includes(miniSearchText) || r.points.some(p => p.includes(miniSearchText));
    return d && t && s;
  });

  if (filtered.length === 0) {
    miniRouteList.innerHTML = '<div class="route-empty">没有匹配的路线～</div>';
    return;
  }
  miniRouteList.innerHTML = filtered.map(r => `
    <div class="route-item" data-route="${r.id}">
      <div class="route-item-title"><span class="route-color" style="background:${r.color}"></span>${r.name}</div>
      <div class="route-item-meta">
        <span>📍 ${r.km}</span><span>⛰ ${r.climb}</span><span>⏱ ${r.time}</span>
        <span style="color:var(--green-700);font-weight:600;">${diffMap[r.diff]}</span>
      </div>
      <div class="route-item-desc">${r.desc}</div>
    </div>
  `).join('');

  document.querySelectorAll('#miniRouteList .route-item').forEach(item => {
    item.addEventListener('click', () => {
      // 点击路线 → 切回地图页并高亮
      switchTab('map');
      showRouteDetail(item.dataset.route);
    });
  });
}

document.querySelectorAll('.mini-chip[data-diff]').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.mini-chip[data-diff]').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    miniDiff = chip.dataset.diff;
    renderMiniRoutes();
  });
});
document.querySelectorAll('.mini-chip[data-theme]').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.mini-chip[data-theme]').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    miniTheme = chip.dataset.theme;
    renderMiniRoutes();
  });
});
miniRouteSearch.addEventListener('input', () => {
  miniSearchText = miniRouteSearch.value.trim();
  renderMiniRoutes();
});

function switchTab(name) {
  tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  pages.forEach(p => p.classList.toggle('active', p.dataset.page === name));
}

// ============================================================
//  景观页渲染
// ============================================================
const miniLandscapeGrid = document.getElementById('miniLandscapeGrid');
miniLandscapeGrid.innerHTML = landscapes.map(l => `
  <div class="mini-land-card">
    <div class="mini-land-emoji">${l.emoji}</div>
    <div class="mini-land-name">${l.name}</div>
    <div class="mini-land-type">${l.type}</div>
    <div class="mini-land-desc">${l.desc}</div>
  </div>
`).join('');

// ============================================================
//  初始化
// ============================================================
renderMiniRoutes();
