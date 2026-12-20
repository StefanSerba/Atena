/* =====================================================================
   PROMOȚII — bannerele de deasupra meniurilor (pagina Meniu)
   ---------------------------------------------------------------------
   Aici schimbi bannerele. Fiecare banner e un bloc { ... } din listă.

   eticheta   – textul mic auriu de sus (ex. „Seară promoțională”)
   titlu      – titlul mare
   text       – rândul de sub titlu
   poza       – poza de fundal (pune-o în img/promo/; ideal 1200 × 400 px)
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
        titlu: 'Black by Doncafe vine în Otopeni',
        text: 'Deschidem în curând o nouă locație. Te așteptăm!',
        eticheta_en: 'Coming soon',
        titlu_en: 'Black by Doncafe is coming to Otopeni',
        text_en: "We're opening a new location soon. See you there!",
        poza: 'img/home/locatie-2.jpg?v=20261220',
        link: '',
        de_la: '',
        pana_la: ''
    }
];
