/* 主题：默认深色（对标 topbook），可切浅色稿纸。选择记本地。*/
(function () {
  function apply(t) {
    document.documentElement.setAttribute('data-theme', t);
    var b = document.getElementById('themeToggle');
    if (b) b.textContent = t === 'dark' ? '☀' : '☾';
  }
  var saved = null;
  try { saved = localStorage.getItem('ma-theme'); } catch (e) {}
  apply(saved || 'dark');

  window.toggleTheme = function () {
    var cur = document.documentElement.getAttribute('data-theme') || 'dark';
    var next = cur === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem('ma-theme', next); } catch (e) {}
  };

  function ready() {
    if (document.getElementById('themeToggle')) return;
    var b = document.createElement('button');
    b.id = 'themeToggle';
    b.className = 'theme-toggle';
    b.title = '切换明暗主题';
    b.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? '☀' : '☾';
    b.addEventListener('click', window.toggleTheme);
    document.body.appendChild(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
