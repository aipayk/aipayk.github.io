(function () {
  var QQ_NUM = '1901690820';

  function copyQqNumber() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(QQ_NUM).catch(function () {});
      return;
    }
    try {
      var ta = document.createElement('textarea');
      ta.value = QQ_NUM;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) {}
  }

  function createQqSvg(size) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size || 20));
    svg.setAttribute('height', String(size || 20));
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('fill', 'currentColor');

    var path = document.createElementNS(ns, 'path');
    path.setAttribute(
      'd',
      'M12.003 2c-3.93 0-6.81 2.91-6.81 6.77 0 .74.11 1.46.32 2.13-.77 1.15-1.26 2.52-1.26 3.74 0 .97.37 1.56.92 1.56.37 0 .79-.34 1.12-.82.43.87 1.07 1.59 1.85 2.09-.65.28-1.08.73-1.08 1.24 0 .76 1.06 1.29 2.49 1.29.93 0 1.77-.24 2.31-.62h.29c.54.38 1.38.62 2.31.62 1.43 0 2.49-.53 2.49-1.29 0-.51-.43-.96-1.08-1.24.78-.5 1.42-1.22 1.85-2.09.33.48.75.82 1.12.82.55 0 .92-.59.92-1.56 0-1.22-.49-2.59-1.26-3.74.21-.67.32-1.39.32-2.13C18.813 4.91 15.933 2 12.003 2zm-2.32 6.65c.46 0 .84.48.84 1.07s-.38 1.07-.84 1.07-.84-.48-.84-1.07.38-1.07.84-1.07zm4.64 0c.46 0 .84.48.84 1.07s-.38 1.07-.84 1.07-.84-.48-.84-1.07.38-1.07.84-1.07zm-2.32 3.1c1.19 0 2.16.43 2.16.95 0 .45-.97 1.11-2.16 1.11s-2.16-.66-2.16-1.11c0-.52.97-.95 2.16-.95z'
    );
    svg.appendChild(path);
    return svg;
  }

  function mount() {
    if (!document.body || document.getElementById('aipayk-qq-float')) return;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'aipayk-qq-float';
    btn.className = 'qq-float-btn';
    btn.title = '点击查看客服 QQ 号（' + QQ_NUM + '）';
    btn.setAttribute('aria-label', '查看客服 QQ 号 ' + QQ_NUM);
    btn.setAttribute('aria-expanded', 'false');

    var iconWrap = document.createElement('span');
    iconWrap.className = 'qq-float-icon';
    iconWrap.appendChild(createQqSvg(20));

    var textWrap = document.createElement('span');
    textWrap.className = 'qq-float-text';
    var titleEl = document.createElement('strong');
    titleEl.textContent = 'QQ客服';
    var subEl = document.createElement('small');
    subEl.textContent = QQ_NUM;
    textWrap.appendChild(titleEl);
    textWrap.appendChild(subEl);

    btn.appendChild(iconWrap);
    btn.appendChild(textWrap);

    var card = document.createElement('div');
    card.id = 'aipayk-qq-card';
    card.className = 'qq-popover';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-label', 'AIPayK 专属 QQ 客服');

    var head = document.createElement('div');
    head.className = 'qq-popover-head';

    var brand = document.createElement('div');
    brand.className = 'qq-popover-brand';
    var badge = document.createElement('span');
    badge.className = 'qq-popover-badge';
    badge.appendChild(createQqSvg(16));
    var brandTitle = document.createElement('strong');
    brandTitle.textContent = 'AIPayK 专属 QQ 客服';
    brand.appendChild(badge);
    brand.appendChild(brandTitle);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'qq-popover-close';
    closeBtn.setAttribute('aria-label', '关闭客服浮窗');
    closeBtn.textContent = '×';

    head.appendChild(brand);
    head.appendChild(closeBtn);

    var numBox = document.createElement('div');
    numBox.className = 'qq-popover-numbox';
    var numLabel = document.createElement('div');
    numLabel.className = 'qq-popover-label';
    numLabel.textContent = '客服 QQ 号';
    var numVal = document.createElement('div');
    numVal.className = 'qq-popover-num';
    numVal.textContent = QQ_NUM;
    var numSub = document.createElement('div');
    numSub.className = 'qq-popover-sub';
    numSub.textContent = '已开放免验证添加，搜号直达客服';
    numBox.appendChild(numLabel);
    numBox.appendChild(numVal);
    numBox.appendChild(numSub);

    var statusEl = document.createElement('div');
    statusEl.id = 'aipayk-qq-status';
    statusEl.className = 'qq-popover-status';
    statusEl.setAttribute('role', 'status');
    statusEl.setAttribute('aria-live', 'polite');
    statusEl.textContent = '✓ 已复制 QQ 号，请打开 QQ 搜索添加';

    var copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.id = 'aipayk-qq-copy-btn';
    copyBtn.className = 'qq-popover-copy';
    copyBtn.textContent = '一键复制 QQ 号';

    card.appendChild(head);
    card.appendChild(numBox);
    card.appendChild(statusEl);
    card.appendChild(copyBtn);

    function triggerCopyFeedback() {
      copyQqNumber();
      statusEl.textContent = '✓ 已复制 QQ 号，请打开 QQ 搜索添加';
      statusEl.classList.add('is-active');
    }

    function openCard() {
      card.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      triggerCopyFeedback();
    }

    function closeCard() {
      card.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    }

    btn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (card.classList.contains('is-open')) {
        closeCard();
      } else {
        openCard();
      }
    });

    copyBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      triggerCopyFeedback();
      copyBtn.textContent = '✓ 已复制 ' + QQ_NUM;
      setTimeout(function () {
        copyBtn.textContent = '一键复制 QQ 号';
      }, 2000);
    });

    closeBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      closeCard();
    });

    card.addEventListener('click', function (ev) {
      ev.stopPropagation();
    });

    document.addEventListener('click', function () {
      if (card.classList.contains('is-open')) {
        closeCard();
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && card.classList.contains('is-open')) {
        closeCard();
      }
    });

    document.body.appendChild(card);
    document.body.appendChild(btn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
