/* 统一外壳：左侧竖导航 + 顶部搜索栏 + 页脚
   页面只需 <main class="main">…</main> 并引入本脚本 */
(function () {
  var ICON = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
    article: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 12h7M9 16h7"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.1-.4-.4-2.1z"/>',
    forum: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'
  };
  var NAV = [
    { id: 'index', href: 'index.html', ico: 'home', tip: '首页' },
    { id: 'free', href: 'free.html', ico: 'article', tip: '文章' },
    { id: 'kb', href: 'kb.html', ico: 'tool', tip: '知识库' },
    { id: 'forum', href: 'forum.html', ico: 'forum', tip: '讨论区' },
    { id: 'about', href: 'about.html', ico: 'info', tip: '关于' }
  ];
  // 当前页：从文件名推断
  var page = (location.pathname.split('/').pop() || 'index.html').replace('.html', '');
  if (page.indexOf('post-') === 0) page = 'free';

  var side = '<aside class="sidebar">' +
    '<a class="side-logo" href="index.html" title="Mountain AI">M</a>' +
    '<nav class="side-nav">' +
    NAV.map(function (n) {
      return '<a href="' + n.href + '" class="' + (n.id === page ? 'on' : '') + '">' +
        '<svg viewBox="0 0 24 24">' + ICON[n.ico] + '</svg>' +
        '<span class="tip">' + n.tip + '</span></a>';
    }).join('') +
    '</nav>' +
    '<div class="side-bottom">' +
    '<a href="#" id="sideTheme" title="切换主题"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg><span class="tip">切换明暗</span></a>' +
    '</div></aside>';

  var top = '<header class="topbar"><div class="topbar-inner">' +
    '<a class="logo" href="index.html"><span class="lm">M</span><span>Mountain <em>AI</em></span></a>' +
    '<div class="searchbar">' +
    '<svg class="si" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
    '<input id="siteSearch" type="text" placeholder="搜索技能、工具、文章、知识库…" autocomplete="off">' +
    '<div class="search-results" id="searchResults"></div>' +
    '</div>' +
    '<div class="top-actions">' +
    '<a class="btn-top" href="about.html">关于</a>' +
    '<a class="btn-top solid" href="kb.html">进入知识库 →</a>' +
    '</div></div></header>';

  document.body.insertAdjacentHTML('afterbegin', side + top);

  // 主题切换（与 theme.js 协作）
  var st = document.getElementById('sideTheme');
  if (st) st.addEventListener('click', function (e) {
    e.preventDefault();
    if (window.toggleTheme) window.toggleTheme();
  });

  // 本地搜索索引
  var INDEX = [
    { t: '成功者地图与我的验证', c: '文章 · 第01条正片', u: 'post-01.html' },
    { t: '为什么从第 0 天开始拍', c: '文章 · 立项', u: 'post-02.html' },
    { t: '公开进度：每 5 条一次汇报', c: '文章 · 方法论', u: 'post-03.html' },
    { t: 'AI 通识 · 知识库分类索引', c: '知识库', u: 'kb.html' },
    { t: '一人自媒体 · 选题与素材包', c: '知识库', u: 'kb.html' },
    { t: '稿纸风画面生成器', c: '工具', u: 'kb.html' },
    { t: '选题库 · 每天挖 6000+ 真实提问', c: '工具', u: 'kb.html' },
    { t: 'AI前沿 / 创业手记 / 天方夜谭', c: '讨论区板块', u: 'forum.html' },
    { t: '素材包试吃装 · 免费领取', c: '免费内容', u: 'free.html' },
    { t: 'Mountain AI 是什么', c: '关于', u: 'about.html' }
  ];
  var input = document.getElementById('siteSearch');
  var box = document.getElementById('searchResults');
  if (input && box) {
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      if (!q) { box.classList.remove('open'); box.innerHTML = ''; return; }
      var hit = INDEX.filter(function (x) {
        return (x.t + x.c).toLowerCase().indexOf(q) >= 0;
      }).slice(0, 8);
      box.innerHTML = hit.length
        ? hit.map(function (x) {
            return '<a href="' + x.u + '">' + x.t + '<span class="st">' + x.c + '</span></a>';
          }).join('')
        : '<div class="empty">没找到「' + input.value + '」，去知识库看看 →</div>';
      box.classList.add('open');
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.searchbar')) box.classList.remove('open');
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { var a = box.querySelector('a'); if (a) location.href = a.getAttribute('href'); }
    });
  }
})();
