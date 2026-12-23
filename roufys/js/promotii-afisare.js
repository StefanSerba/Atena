/* Afișează bannerele din js/promotii.js deasupra meniurilor (restaurant.html / restaurant-en.html).
   Rulează imediat după <div id="promotii">, ca pagina să nu „sară”. */
(function () {
    var loc = document.getElementById('promotii');
    var lista = window.PROMOTII;
    if (!loc || !lista || !lista.length) return;
    var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;

    // azi, ca AAAA-LL-ZZ (ora României, a telefonului)
    var d = new Date();
    var azi = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);

    var css = document.createElement('style');
    css.textContent =
        '#promotii{display:flex;flex-direction:column;gap:14px;margin:0 0 14px}' +
        '.pr-ban{position:relative;display:block;overflow:hidden;border-radius:18px;background:#222 center/cover no-repeat;color:#fff;text-decoration:none}' +
        '.pr-ban::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.66) 0%,rgba(0,0,0,.36) 55%,rgba(0,0,0,0) 100%)}' +
        'a.pr-ban:hover{color:#fff}' +
        '.pr-in{position:relative;padding:30px 20px;text-shadow:0 1px 8px rgba(0,0,0,.75)}' +
        '.pr-tag{display:inline-block;font-family:"Inter",sans-serif;font-weight:500;font-size:11px;line-height:1.4em;background:#aa8453;color:#fff;padding:3px 11px;border-radius:12px;margin-bottom:8px}' +
        '.pr-t{font-family:"Outfit","Inter",sans-serif;font-weight:500;letter-spacing:-.01em;font-size:22px;line-height:1.2em;margin:0 0 4px;color:#fff}' +
        '.pr-s{font-size:14px;line-height:1.4em;color:rgba(255,255,255,.95);margin:0}' +
        '.pr-go{position:absolute;right:16px;top:50%;transform:translateY(-50%);color:#aa8453;font-size:30px;line-height:1}' +
        '@media(min-width:768px){#promotii{margin-bottom:24px}.pr-in{padding:37px 32px}.pr-t{font-size:26px}}';
    document.head.appendChild(css);

    lista.forEach(function (p) {
        if (!p || !p.titlu) return;
        if (p.de_la && azi < p.de_la) return;      // încă n-a început
        if (p.pana_la && azi > p.pana_la) return;  // a expirat
        var link = p.link || '';
        var b = document.createElement(link ? 'a' : 'div');
        b.className = 'pr-ban';
        if (link) {
            b.href = link;
            if (/^https?:/i.test(link)) { b.target = '_blank'; b.rel = 'noopener noreferrer'; }
        }
        if (p.poza) b.style.backgroundImage = 'url("' + String(p.poza).replace(/"/g, '') + '")';
        var inn = document.createElement('div');
        inn.className = 'pr-in';
        var tag = (en && p.eticheta_en) || p.eticheta;
        if (tag) { var t = document.createElement('span'); t.className = 'pr-tag'; t.textContent = tag; inn.appendChild(t); }
        var h = document.createElement('div'); h.className = 'pr-t'; h.textContent = (en && p.titlu_en) || p.titlu; inn.appendChild(h);
        var txt = (en && p.text_en) || p.text;
        if (txt) { var s = document.createElement('p'); s.className = 'pr-s'; s.textContent = txt; inn.appendChild(s); }
        b.appendChild(inn);
        if (link) { var go = document.createElement('span'); go.className = 'pr-go'; go.setAttribute('aria-hidden', 'true'); go.textContent = '›'; b.appendChild(go); }
        loc.appendChild(b);
    });
    if (!loc.children.length) loc.style.display = 'none';
})();
