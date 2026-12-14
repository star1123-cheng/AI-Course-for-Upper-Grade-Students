/**
 * 著作權浮水印：在頁面角落顯示「Created by …」標示（不攔截點擊，純 textContent）。
 */
(function () {
  var script = document.currentScript;
  var data = (script && script.dataset) || {};

  var text = data.text || 'Created by 祐誠老師';
  var position = /^(top|bottom)-(left|right)$/.test(data.position || '') ? data.position : 'bottom-right';
  var parts = position.split('-');
  var offsetX = data.offsetX || '12px';
  var offsetY = data.offsetY || '12px';
  var size = data.size || '13px';
  var opacity = isFinite(parseFloat(data.opacity)) ? data.opacity : '0.82';

  function mount() {
    if (document.querySelector('.cw-watermark')) return;
    var el = document.createElement('div');
    el.className = 'cw-watermark';
    el.setAttribute('aria-hidden', 'true');
    el.textContent = text;

    var s = el.style;
    s.position = 'fixed';
    s[parts[0]] = offsetY;
    s[parts[1]] = offsetX;
    s.zIndex = '2147483000';
    s.pointerEvents = 'none';
    s.userSelect = 'none';
    s.webkitUserSelect = 'none';
    s.padding = '0.35em 0.9em';
    s.borderRadius = '999px';
    s.background = 'rgba(21, 44, 75, 0.9)';
    s.border = '1px solid rgba(255, 255, 255, 0.25)';
    s.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.22)';
    s.color = '#FFFFFF';
    s.font = '700 ' + size + '/1.2 "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
    s.letterSpacing = '0.02em';
    s.whiteSpace = 'nowrap';
    s.opacity = opacity;
    document.body.appendChild(el);
  }

  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
})();
