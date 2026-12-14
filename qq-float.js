(function () {
  var QQ_NUM = '1901690820';

  function isMobile() {
    return /Android|iPhone|iPad|iPod|Mobile|MicroMessenger|QQ\//i.test(navigator.userAgent || '');
  }

  function getQqHref() {
    if (isMobile()) {
      return 'mqqwpa://im/chat?chat_type=wpa&uin=' + QQ_NUM + '&version=1&src_type=web';
    }
    return 'tencent://message/?uin=' + QQ_NUM + '&Site=AIPayK&Menu=yes';
  }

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

  function createQqSvg() {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '20');
    svg.setAttribute('height', '20');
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

  var toastTimer = null;
  function showToast() {
    var toast = document.getElementById('aipayk-qq-toast');
    if (!toast) return;
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 3500);
  }

  function mount() {
    if (!document.body || document.getElementById('aipayk-qq-float')) return;

    var link = document.createElement('a');
    link.id = 'aipayk-qq-float';
    link.className = 'qq-float-btn';
    link.href = getQqHref();
    link.title = '点击唤起 QQ 对话（客服 QQ：' + QQ_NUM + '）';
    link.setAttribute('aria-label', '点击联系 QQ 客服 ' + QQ_NUM);

    var iconWrap = document.createElement('span');
    iconWrap.className = 'qq-float-icon';
    iconWrap.appendChild(createQqSvg());

    var textWrap = document.createElement('span');
    textWrap.className = 'qq-float-text';
    var titleEl = document.createElement('strong');
    titleEl.textContent = 'QQ客服';
    var subEl = document.createElement('small');
    subEl.textContent = QQ_NUM;
    textWrap.appendChild(titleEl);
    textWrap.appendChild(subEl);

    link.appendChild(iconWrap);
    link.appendChild(textWrap);

    var toast = document.createElement('div');
    toast.id = 'aipayk-qq-toast';
    toast.className = 'qq-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.textContent = '正在唤起 QQ 对话，已复制客服 QQ：' + QQ_NUM + '（未弹出请直接搜索添加）';

    link.addEventListener('click', function () {
      link.href = getQqHref();
      copyQqNumber();
      showToast();
    });

    document.body.appendChild(link);
    document.body.appendChild(toast);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
