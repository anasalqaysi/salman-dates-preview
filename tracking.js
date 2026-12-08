/**
 * Salman Dates — Client Preview Session Recording & Tracking Hook
 * ---------------------------------------------------------------
 * ضع مفتاح التعقّب وتسجيل الشاشة هنا (مثل Microsoft Clarity Project ID)
 * وسيبدأ تسجيل جلسات العميل تلقائياً بدون أي تعديل إضافي.
 */
(function () {
  // 1. مفتاح Microsoft Clarity لمشروع Salman Dates
  var CLARITY_PROJECT_ID = 'zpuugib91p';

  if (CLARITY_PROJECT_ID && CLARITY_PROJECT_ID.trim() !== '') {
    (function (c, l, a, r, i, t, y) {
      c[a] =
        c[a] ||
        function () {
          (c[a].q = c[a].q || []).push(arguments);
        };
      t = l.createElement(r);
      t.async = 1;
      t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0];
      y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', CLARITY_PROJECT_ID.trim());
  }
})();
