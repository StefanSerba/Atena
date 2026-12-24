/* Afișează bannerele din js/promotii.js sus pe pagina Meniu (restaurant.html / restaurant-en.html), late cât ecranul, lipite de antet.
   Rulează imediat după <div id="promotii">, ca pagina să nu „sară”. Fără niciun banner activ, <div>-ul rămâne gol. */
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
        '#promotii .pr-ban{display:flex;align-items:flex-end;min-height:248px;background:#222 center/cover no-repeat;color:#fff;text-decoration:none}' +
        '#promotii .pr-ban+.pr-ban{margin-top:6px}' +
        // sub text, poza se închide spre negru; la un text mai lung cresc și partea închisă, și bannerul
        '.pr-in{--sus:107px;flex:1;min-width:0;padding:var(--sus) 0 18px;background:linear-gradient(0deg,rgba(0,0,0,.9),rgba(0,0,0,.66) calc(100% - var(--sus)),rgba(0,0,0,0))}' +
        '.pr-rand{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;padding:0 20px}' +
        '.pr-sus,.pr-s{margin:0;font-family:var(--text);font-size:15px;line-height:1.4;color:#fff}' +
        '.pr-t{margin:2px 0 4px;font-size:36px;line-height:1.14}' +
        '.pr-go{font-size:36px;line-height:1}' +
        '@media(min-width:768px){.pr-rand{padding:0 32px}}' +
        // pe calculator textul începe de unde începe și logo-ul
        '@media(min-width:992px){.pr-rand{max-width:960px;margin:0 auto;padding:0 12px}}' +
        '@media(min-width:1200px){.pr-rand{max-width:1140px}}' +
        // mărimile de tabletă și calculator; telefonul ținut culcat rămâne cu bannerul mic, ca să se vadă și meniurile
        '@media(min-width:768px) and (min-height:501px){#promotii .pr-ban{min-height:380px}.pr-in{--sus:164px;padding-bottom:36px}.pr-sus,.pr-s{font-size:17px}.pr-t{font-size:60px}}';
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
        var inn = document.createElement('div'); inn.className = 'pr-in';
        var rand = document.createElement('div'); rand.className = 'pr-rand';
        var scris = document.createElement('div');
        var tag = (en && p.eticheta_en) || p.eticheta;
        if (tag) { var t = document.createElement('div'); t.className = 'pr-sus'; t.textContent = tag; scris.appendChild(t); }
        var h = document.createElement('div'); h.className = 'pr-t'; h.textContent = (en && p.titlu_en) || p.titlu; scris.appendChild(h);
        var txt = (en && p.text_en) || p.text;
        if (txt) { var s = document.createElement('p'); s.className = 'pr-s'; s.textContent = txt; scris.appendChild(s); }
        rand.appendChild(scris);
        if (link) { var go = document.createElement('span'); go.className = 'pr-go'; go.setAttribute('aria-hidden', 'true'); go.textContent = '›'; rand.appendChild(go); }
        inn.appendChild(rand);
        b.appendChild(inn);
        loc.appendChild(b);
    });
})();
