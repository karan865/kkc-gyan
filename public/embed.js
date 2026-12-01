(function () {
  var script = document.currentScript;
  if (!script) return;

  var exam = script.getAttribute('data-exam') || 'ssc-cgl';
  var theme = script.getAttribute('data-theme') || 'light';
  var origin = new URL(script.src).origin;

  var iframe = document.createElement('iframe');
  iframe.src = origin + '/embed/daily-quiz/' + encodeURIComponent(exam) + '/?theme=' + encodeURIComponent(theme);
  iframe.title = exam.toUpperCase() + ' Daily Quiz';
  iframe.loading = 'lazy';
  iframe.style.width = '100%';
  iframe.style.border = '0';
  iframe.style.minHeight = '420px';
  iframe.style.borderRadius = '12px';

  window.addEventListener('message', function (event) {
    if (event.origin !== origin) return;
    if (event.data && event.data.type === 'kkc-embed-height' && typeof event.data.height === 'number') {
      iframe.style.height = Math.max(320, event.data.height + 12) + 'px';
    }
  });

  script.parentNode.insertBefore(iframe, script.nextSibling);
})();
