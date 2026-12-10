/* LINEで相談する導線の計測（2026-12-10）
 * ボタンは各ページのHTMLに直接書いてある（トップ・お問い合わせ・実績・LP33本）。
 * LINEのURLを変えるときは、全ページの https://line.me/R/ti/p/%40817mckow を置換する。
 * data-place で、どのボタンから押されたかを分けて数える。 */
document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="line.me/"]');
    if (a && window.gtag) gtag('event', 'line_click', { page: location.pathname, place: a.getAttribute('data-place') || '' });
});
