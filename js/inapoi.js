/*
 * Butonul „← înapoi” din paginile de meniu: când derulezi, apare și în bara de sus
 * (în stânga, logo-ul stă la mijloc; doar pe telefon/tabletă), ca să poți reveni oricând cu o atingere.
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
    // logo-ul trebuie să fie exact la mijlocul ecranului: în dreapta e butonul de meniu (≡), deci lăsăm același spațiu și în stânga
    var meniu = document.querySelector('.navbar .navbar-toggler');
    function potriveste() {
        if (meniu && meniu.offsetWidth) loc.style.setProperty('--md-toggler', meniu.offsetWidth + 'px');
    }
    potriveste();
    window.addEventListener('resize', potriveste);
})();
