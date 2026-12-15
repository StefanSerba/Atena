/*
 * Butonul „← înapoi” din paginile de meniu: când derulezi, apare și în bara de sus
 * (în locul logo-ului, doar pe telefon/tabletă), ca să poți reveni oricând cu o atingere.
 */
(function () {
    var inapoi = document.querySelector('.md-back');
    var loc = document.querySelector('.navbar .logo-wrapper');
    if (!inapoi || !loc) return;
    var a = document.createElement('a');
    a.className = 'md-nav-back';
    a.href = inapoi.getAttribute('href');
    var cerc = document.createElement('span');
    cerc.textContent = '←';
    a.appendChild(cerc);
    a.appendChild(document.createTextNode(inapoi.textContent.replace(/^\s*←\s*/, '')));
    loc.appendChild(a);
    loc.classList.add('are-inapoi');
})();
