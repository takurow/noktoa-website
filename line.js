/* LINEで相談する導線（2026-12-10）
 * LINE_URL に友だち追加URL（https://lin.ee/... など）を入れた瞬間に、サイトへ出る。
 * 空のあいだは何も表示しない。
 * 置き場所: お問い合わせの案内枠（#line-slot）と、携帯の画面下の固定ボタン。
 * アイコンはLINE公式の無加工（色変更不可・携帯40px以上）。 */
(function () {
    var LINE_URL = 'https://line.me/R/ti/p/%40817mckow';

    // 手元の確認用: localhost で ?line=preview を付けたときだけ仮URLで表示
    var local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
    if (!LINE_URL && local && /[?&]line=preview/.test(location.search)) LINE_URL = 'https://line.me/R/ti/p/%40example';
    if (!LINE_URL) return;

    var ICON = '/assets/line-icon.png';

    function track() {
        if (window.gtag) gtag('event', 'line_click', { page: location.pathname });
    }

    function link(cls, inner, label) {
        var a = document.createElement('a');
        a.className = cls;
        a.href = LINE_URL;
        a.target = '_blank';
        a.rel = 'noopener';
        if (label) a.setAttribute('aria-label', label);
        a.innerHTML = inner;
        a.addEventListener('click', track);
        return a;
    }

    function icon(size) {
        return '<img src="' + ICON + '" alt="" width="' + size + '" height="' + size + '">';
    }

    // ① お問い合わせページの案内枠
    var slot = document.getElementById('line-slot');
    if (slot) {
        slot.appendChild(link('line-btn', icon(40) + '<span>LINEで相談する</span>'));
        slot.hidden = false;
    }

    // ② 携帯の画面下。既存の相談ボタンがあれば横に添え、なければLINEだけの帯を置く
    var bar = document.querySelector('.sticky-cta');
    if (bar) {
        var main = bar.querySelector('a');
        if (main) {
            var row = document.createElement('div');
            row.className = 'sticky-row';
            main.parentNode.insertBefore(row, main);
            row.appendChild(main);
            row.appendChild(link('line-sq', icon(40), 'LINEで相談する'));
        }
    } else if (slot) {
        bar = document.createElement('div');
        bar.className = 'sticky-cta line-only';
        bar.appendChild(link('line-wide', icon(40) + '<span>LINEで相談する</span>'));
        document.body.appendChild(bar);
    }
})();
