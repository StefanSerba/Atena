/* =====================================================================
   PROMOȚII — bannerele de sus, late cât ecranul (pagina Meniu)
   ---------------------------------------------------------------------
   Aici schimbi bannerele. Fiecare banner e un bloc { ... } din listă.

   eticheta   – rândul mic de deasupra titlului (ex. „În curând”)
   titlu      – titlul mare; cel mai bine 2-4 cuvinte, ca să încapă pe un rând pe telefon
   text       – rândul de sub titlu
   poza       – poza din spate (pune-o în img/promo/; ideal 1920 × 990 px). Ce e important
                să fie la mijloc: pe telefon se taie din stânga și din dreapta, pe calculator
                de sus și de jos. Partea de jos se închide la culoare, sub text
   link       – opțional: unde duce bannerul la apăsare (ex. 'tel:+40733444777'
                sau 'https://www.instagram.com/black.by.doncafe/'); lasă '' dacă nu duce nicăieri
   de_la      – prima zi în care apare, scrisă AAAA-LL-ZZ (lasă '' = apare de acum)
   pana_la    – ultima zi în care apare, scrisă AAAA-LL-ZZ (lasă '' = nu expiră)
   eticheta_en, titlu_en, text_en – textele pentru pagina în engleză
                (dacă le lași goale, apare textul în română)

   Mai multe bannere active apar unul sub altul, în ordinea din listă.
   Ca să scoți un banner: șterge-i blocul sau pune-i pana_la o dată trecută.
   Atenție: fiecare text stă între ghilimele simple ' ', iar blocurile sunt
   despărțite prin virgulă.
   ===================================================================== */
window.PROMOTII = [
    {
        eticheta: 'În curând',
        titlu: 'Venim în Otopeni',
        text: 'Deschidem o nouă locație. Te așteptăm!',
        eticheta_en: 'Soon',
        titlu_en: 'Coming to Otopeni',
        text_en: "We're opening a new location. See you there!",
        poza: 'img/promo/otopeni.webp',
        link: '',
        de_la: '',
        pana_la: ''
    }
];
