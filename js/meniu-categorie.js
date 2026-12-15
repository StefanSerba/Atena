/*
 * Paginile de categorie din meniu (mic-dejun.html, desert.html, burgeri.html, bauturi-<meniu>.html, mancare-<meniu>.html)
 * și variantele lor în engleză (…-en.html, care încarcă în plus js/meniu-en.js cu traducerile)
 * - desenează casetele categoriei din data-categorie="..." de pe #md-grid
 * - „Lista mea” comună pentru toate categoriile, salvată pe telefon câteva ore
 *   (rămâne când dai înapoi la pagina de meniu și intri în altă categorie)
 *
 * Prețurile sunt în bani (4300 = 43 lei) și cenți (819 = 8,19 €).
 */
(function () {
    // ===== Băuturi: cum apar pe pagină =====
    // 'scris'  = TOATE băuturile apar ca rânduri scrise (nume, cantitate, preț, „+”),
    //            iar fereastra de detalii e și ea doar scrisă – fără poze, nici la cele care au poză.
    // 'mixt'   = cele cu poză în img/menu/bauturi/ apar în căsuțe cu poză, restul ca rânduri scrise
    //            (se detectează singur ce poze există).
    // 'casete' = toate băuturile apar în căsuțe, ca la început (fără poză → logo-ul BLACK).
    var BAUTURI_AFISARE = 'scris';

    // Etichetele 🌶 Picant / 🌱 Vegetarian / Vegan pe produse.
    // false = nu apar deloc (nici în textul descrierii); true = apar din nou.
    var ARATA_ETICHETE = false;

    // Băuturile sunt scrise mai scurt: [id, nume, cantitate, preț în lei, descriere].
    // Euro se calculează singur la cursul de mai jos. Poza: img/menu/bauturi/<id>.jpg
    var CURS_EUR = 5.25;
    // Băuturi: butoanele de sus (secțiuni) și ce grupe intră sub fiecare.
    // În pagină, fiecare grupă își păstrează titlul mic (ex. „Vin” → Vinuri albe, Vinuri roze…).
    // Grupele se scriu mai jos în aceeași ordine.
    var SECTIUNI_BAUTURI = {
        'Cafea & Ceai': ['Clasice', 'Specialități cu cafea'],
        'Răcoritoare':  ['Sucuri & ape', 'Fresh & Limonade'],
        'Mocktails & Milkshake': ['Cocktailuri fără alcool', 'Milkshake'],
        'Bere':         ['Bere'],
        'Vin':          ['Vinuri albe', 'Vinuri roze', 'Vinuri roșii', 'Spumante'],
        'Cocktailuri':  ['Signature', 'Spritz', 'Gin & Tonic', 'Short & Strong'],
        'Spirtoase':    ['Whisky', 'Vodka, Rom & Gin', 'Coniac', 'Lichioruri', 'Vermut & Bitter']
    };
    function grupuri(sectiuni, lista) {
        var sectiuneaGrupei = {};
        Object.keys(sectiuni).forEach(function (s) {
            sectiuni[s].forEach(function (g) { sectiuneaGrupei[g] = s; });
        });
        var produse = [];
        lista.forEach(function (g) {
            g[1].forEach(function (r) {
                produse.push({ id: r[0], nume: r[1], gramaj: r[2], lei: r[3] * 100, eur: Math.round(r[3] * 100 / CURS_EUR),
                               descriere: r[4] || '', ingrediente: r[4] || '', grup: g[0], sectiune: sectiuneaGrupei[g[0]] || g[0] });
            });
        });
        return produse;
    }
    // Mâncare: fiecare produs primește grupa; euro se calculează singur din lei (cursul de mai sus).
    function cuGrup(grup, lista) {
        lista.forEach(function (p) {
            p.grup = grup;
            if (p.eur == null) p.eur = Math.round(p.lei / CURS_EUR);
        });
        return lista;
    }
    // Valori nutriționale / 100 g: nv(kcal, kJ, grăsimi, saturate, glucide, zaharuri, fibre, proteine, sare)
    function nv(kcal, kj, gr, sat, gl, zah, fib, pr, sare) {
        function f(x) { return String(x).replace('.', ','); }
        return { kcal: f(kcal) + ' kcal / ' + kj + ' kJ', grasimi: f(gr) + ' g', saturate: f(sat) + ' g', glucide: f(gl) + ' g',
                 zaharuri: f(zah) + ' g', fibre: f(fib) + ' g', proteine: f(pr) + ' g', sare: f(sare) + ' g' };
    }
    var DECONG = ' Conține ingrediente decongelate.';

    var CATEGORII = {
        'mic-dejun': {
            nume: 'Mic dejun',
            pagina: 'mic-dejun.html',
            poze: 'img/menu/mic-dejun/',
            produse: [
                { id: 'hash-brown-benedict', nume: 'Hash Brown Benedict', gramaj: '200 g', lei: 4300, eur: 819,
                  descriere: 'Galetă de cartofi cu ceapă, spanac proaspăt sote, 2 ouă poșate, sos olandez, boia dulce',
                  ingrediente: 'Galetă de cartofi cu ceapă, spanac proaspăt sote, 2 ouă poșate, sos olandez, sare, piper, boia dulce',
                  nutri: { kcal: '190 kcal / 800 kJ', grasimi: '14 g', saturate: '4 g', glucide: '10 g', zaharuri: '2 g', fibre: '2 g', proteine: '6 g', sare: '0,8 g' } },
                { id: 'eggs-florentine', nume: 'Eggs Florentine', gramaj: '250 g', lei: 3800, eur: 724,
                  descriere: '2 ouă, parmezan, smântână, ceapă, spanac, nucșoară',
                  ingrediente: '2 ouă, parmezan, smântână, ceapă, spanac, nucșoară, sare, piper',
                  nutri: { kcal: '190 kcal / 800 kJ', grasimi: '14 g', saturate: '6 g', glucide: '3 g', zaharuri: '2 g', fibre: '1 g', proteine: '12 g', sare: '0,8 g' } },
                { id: 'london-morning', nume: 'London Morning', gramaj: '200 g', lei: 3900, eur: 743,
                  descriere: '2 ouă ochiuri, bacon crocant, cartofi prăjiți, pâine toast',
                  ingrediente: '2 ouă ochiuri, bacon crocant, cartofi prăjiți, pâine toast, sare, piper',
                  nutri: { kcal: '263 kcal / 1100 kJ', grasimi: '17 g', saturate: '5 g', glucide: '20 g', zaharuri: '1 g', fibre: '2 g', proteine: '9 g', sare: '1,5 g' } },
                { id: 'western-omelet', nume: 'Western Omelet', gramaj: '200 g', lei: 4100, eur: 781,
                  descriere: 'Ceapă, ardei, șuncă, brânză cheddar, 2 ouă, salată verde, pâine toast',
                  ingrediente: 'Ceapă, ardei, șuncă, brânză cheddar, 2 ouă, sare, piper, salată verde, pâine toast',
                  nutri: { kcal: '190 kcal / 800 kJ', grasimi: '14 g', saturate: '6 g', glucide: '4 g', zaharuri: '2 g', fibre: '1 g', proteine: '12 g', sare: '1,5 g' } },
                { id: 'shakshouka', nume: 'Shakshouka', gramaj: '250 g', lei: 4000, eur: 762,
                  descriere: '2 ouă, roșii, ardei, ceapă, usturoi, ardei iute, condimente',
                  ingrediente: '2 ouă, roșii, ardei, ceapă, usturoi, ardei iute, condimente, sare, piper',
                  nutri: { kcal: '84 kcal / 350 kJ', grasimi: '5,8 g', saturate: '1,6 g', glucide: '3,5 g', zaharuri: '2,5 g', fibre: '1,5 g', proteine: '5,5 g', sare: '0,8 g' } },
                { id: 'scrambled-eggs', nume: 'Scrambled Eggs', gramaj: '200 g', lei: 3100, eur: 590,
                  descriere: '2 ouă, unt',
                  ingrediente: '2 ouă, unt, sare, piper',
                  nutri: { kcal: '240 kcal / 1000 kJ', grasimi: '20 g', saturate: '8 g', glucide: '1 g', zaharuri: '0,5 g', fibre: '0 g', proteine: '12 g', sare: '0,5 g' } }
            ]
        },
        'desert': {
            nume: 'Desert',
            pagina: 'desert.html',
            poze: 'img/menu/desert/',
            produse: [
                { id: 'apple-tart', nume: 'Apple Tart', gramaj: '200 g', lei: 4500, eur: 857,
                  descriere: 'Mere Granny Smith, zahăr, făină de migdale, smântână pentru frișcă, înghețată cu aromă de vanilie, coajă de portocală, ouă, unt',
                  ingrediente: 'Mere crude Granny Smith 75 g, zahăr alb 40 g, făină de migdale 30 g, smântână pentru frișcă UHT 32% 30 g, înghețată cu aromă de vanilie 30 g, coajă de portocală crudă 15 g, ouă albe mărimea L 15 g, unt 82% 15 g',
                  alergeni: 'Semințe de susan, Muștar, Țelină, Alune, Soia, Arahide, Gluten, Lapte, Ou',
                  aditivi: 'Conservant: E262',
                  nutri: { kcal: '215,91 kcal / 903 kJ', grasimi: '11,82 g', saturate: '6,83 g', glucide: '24,74 g', zaharuri: '21,99 g', fibre: '1,51 g', proteine: '2,37 g', sare: '0,07 g' } },
                { id: 'chocolate-souffle', nume: 'Chocolate Souffle', gramaj: '200 g', lei: 4500, eur: 857,
                  descriere: 'Ciocolată neagră, frișcă, ouă, înghețată de vanilie, zahăr',
                  ingrediente: 'Ciocolată neagră 45–59% 65 g, smântână pentru frișcă UHT 35% 53 g, ouă albe mărimea L 40 g, înghețată cu aromă de vanilie 30 g, zahăr alb 8 g, făină 000 pentru prăjituri 4 g',
                  alergeni: 'Gluten, Lapte, Ou',
                  aditivi: 'E262i',
                  nutri: { kcal: '343,61 kcal / 1438 kJ', grasimi: '22,51 g', saturate: '14,26 g', glucide: '29,73 g', zaharuri: '23,95 g', fibre: '2,42 g', proteine: '5,38 g', sare: '0,16 g' } },
                { id: 'turkish-knafeh', nume: 'Turkish Knafeh', gramaj: '180 g', lei: 4500, eur: 857,
                  descriere: 'Fidea, brânză, înghețată cu aromă de vanilie, zahăr, ulei de floarea-soarelui, unt bio, fistic copt',
                  ingrediente: 'Fidea 80 g, brânză [urdă, caș din lapte de vacă, caș din lapte de oaie, telemea din lapte de vacă, telemea din lapte de oaie, telemea din lapte de capră, cașcaval, unt, sare max. 4%] 40 g, înghețată cu aromă de vanilie 30 g, zahăr alb 10 g, ulei de floarea-soarelui 10 g, unt bio 65% 10 g, fistic copt 5 g',
                  alergeni: 'Semințe de susan, Muștar, Țelină, Alune, Soia, Arahide, Gluten, Lapte, Ou',
                  aditivi: 'E441, Conservant: E262',
                  nutri: { kcal: '374,73 kcal / 1568 kJ', grasimi: '16,61 g', saturate: '6,72 g', glucide: '44,39 g', zaharuri: '11,51 g', fibre: '0 g', proteine: '10,44 g', sare: '0,87 g' } },
                { id: 'ice-cream', nume: 'Ice Cream', gramaj: '150 g', lei: 3100, eur: 590,
                  descriere: 'Înghețată cu aromă de vanilie, înghețată cu aromă de rom cu sos de stafide și stafide, înghețată de ciocolată cu bucăți și sos de ciocolată',
                  ingrediente: 'Înghețată cu aromă de vanilie 50 g, înghețată cu aromă de rom, sos de stafide și cu stafide 50 g, înghețată cu ciocolată, cu bucăți și sos de ciocolată 50 g',
                  alergeni: 'Gluten, Lapte, Ou',
                  aditivi: 'Conservant: E262, Agent de îngroșare: E1200',
                  nutri: { kcal: '188,97 kcal / 791 kJ', grasimi: '8,4 g', saturate: '7,77 g', glucide: '25,77 g', zaharuri: '25,2 g', fibre: '0,4 g', proteine: '2,37 g', sare: '0,16 g' } },
                { id: 'mango-tiramisu', nume: 'Mango Tiramisu', gramaj: '200 g', lei: 4500, eur: 857,
                  descriere: 'Pișcoturi, brânză mascarpone, piure de mango, frișcă, ou, zahăr, sirop de mango',
                  ingrediente: 'Pișcoturi, brânză mascarpone, piure de mango, frișcă, ou, zahăr, sirop de mango',
                  nutri: null },
                { id: 'mille-feuille', nume: 'Hot Toffee Mille-Feuille', gramaj: '200 g', lei: 4500, eur: 857,
                  descriere: 'Ouă, aluat foietaj, lapte, unt, lapte condensat îndulcit, zahăr, făină, sos caramel',
                  ingrediente: 'Ouă albe mărimea L 60 g, aluat foietaj [făină albă de grâu (origine din UE), apă, uleiuri și grăsimi vegetale rafinate (din palmier, floarea-soarelui, rapiță în proporții variabile – origine UE și afară UE), emulsifiant (mono- și digliceride ale acizilor grași), sare, oțet din vin, acidifiant (acid citric)] 50 g, lapte 3,5% 50 g, unt 82% 30 g, lapte condensat îndulcit 20 g, zahăr alb 15 g, făină 000 pentru prăjituri 15 g, sos caramel 10 g',
                  alergeni: 'Gluten, Lapte, Ou',
                  aditivi: 'Agenți de sechestrare: E330, Emulsifiant: E471',
                  nutri: { kcal: '291,2 kcal / 1218 kJ', grasimi: '18,48 g', saturate: '10,04 g', glucide: '25,43 g', zaharuri: '13,74 g', fibre: '0,26 g', proteine: '5,8 g', sare: '0,36 g' } }
            ]
        },
        'burgeri': {
            nume: 'Burgeri',
            pagina: 'burgeri.html',
            poze: 'img/menu/burgeri/',
            inclus: 'Cartofi prăjiți proaspeți',   // apare în „Lista mea” sub fiecare burger, câte o porție la fiecare, 0 lei
            produse: [
                { id: 'smash-black-burger', nume: 'Smash Black Burger', gramaj: '320 g', lei: 5900, eur: 1124,
                  descriere: 'Carne Black Angus, cheddar, salată iceberg, ceapă albă, castraveți murați, sos aioli barbeque, cartofi prăjiți proaspeți',
                  ingrediente: 'Carne de vită Black Angus 140 g, chiflă 80 g, salată iceberg 20 g, brânză cheddar 20 g, sos aioli barbeque 20 g, castraveți murați 15 g, ceapă albă 10 g, sare 3 g, piper 1 g / cartofi prăjiți proaspeți. Conține ingrediente decongelate.',
                  alergeni: 'Soia, Alune, Lapte, Semințe de susan, Ou, Gluten, Muștar',
                  aditivi: 'Conservant: E252, E250, Antioxidant: E301',
                  nutri: { kcal: '289,43 kcal / 1211 kJ', grasimi: '17,04 g', saturate: '6,29 g', glucide: '13,3 g', zaharuri: '0,74 g', fibre: '0,52 g', proteine: '8,24 g', sare: '1,23 g' } },
                { id: 'the-black', nume: 'The Black', gramaj: '400 g', lei: 6500, eur: 1238,
                  descriere: 'Carne de vită, bacon afumat crocant, cheddar, roșii, castraveți murați, trei feluri de ceapă, maioneză, cartofi prăjiți proaspeți',
                  ingrediente: 'Carne de vită crudă tocată 70% / 30% 170 g, chiflă albă simplă 80 g, roșii 35 g, sos maioneză 20 g, salată iceberg 20 g, castraveți murați 20 g, cheddar felii 20 g, bacon afumat crocant [piept de porc, sare, sirop de glucoză, aromă de fum] 15 g, ceapă fulgi 8 g, ceapă roșie 10 g, ceapă albă crudă 10 g, usturoi gătit 5 g, sare de masă iodată 2 g, piper negru măcinat 1 g / cartofi prăjiți proaspeți',
                  alergeni: 'Soia, Alune, Lapte, Semințe de susan, Ou, Gluten, Muștar',
                  aditivi: 'Conservant: E252, E250, Antioxidant: E301',
                  nutri: { kcal: '289,43 kcal / 1211 kJ', grasimi: '17,04 g', saturate: '6,29 g', glucide: '13,3 g', zaharuri: '0,74 g', fibre: '0,52 g', proteine: '8,24 g', sare: '1,23 g' } },
                { id: 'dallas-cowboy', nume: 'Dallas Cowboy', gramaj: '500 g', lei: 7000, eur: 1333,
                  descriere: 'Carne de vită, cheddar, salsa, sos barbeque, ardei chili iute, ardei copt, ceapă, cartofi prăjiți proaspeți',
                  ingrediente: 'Carne de vită crudă tocată 70% / 30% 150 g, chiflă albă simplă 80 g, salsa 38 g, roșii 35 g, sos barbeque 20 g, salată iceberg 20 g, cheddar felii 20 g, ceapă fulgi 10 g, ardei chili iute crud 10 g, ceapă roșie 10 g, ardei capia copt decojit [ardei capia, apă, sare, oțet din vin 0,7%, stabilizator: clorură de calciu, usturoi, îndulcitor: zaharină] 5 g, sare de masă iodată 2 g, piper negru măcinat 1 g / cartofi prăjiți proaspeți',
                  alergeni: 'Soia, Alune, Lapte, Semințe de susan, Ou, Gluten',
                  aditivi: 'Agent antiaglomerant: E509, Îndulcitor: E954, Conservant: E385, Antioxidant: E300, Stabilizator: E415',
                  nutri: { kcal: '253,6 kcal / 1061 kJ', grasimi: '14,71 g', saturate: '5,94 g', glucide: '12,87 g', zaharuri: '0,93 g', fibre: '0,63 g', proteine: '7,65 g', sare: '1,17 g' } },
                { id: 'double-black', nume: 'Double Black', gramaj: '600 g', lei: 8000, eur: 1524,
                  descriere: 'Dublă carne de vită (300 g), dublu cheddar, roșii, ceapă roșie și albă, maioneză, cartofi prăjiți proaspeți',
                  ingrediente: 'Carne de vită crudă tocată 70% / 30% 300 g, chiflă albă simplă 80 g, cheddar felii 40 g, roșii 35 g, maioneză 25 g, ceapă roșie 20 g, ceapă albă crudă 20 g, salată iceberg 20 g / cartofi prăjiți proaspeți',
                  alergeni: 'Soia, Alune, Lapte, Semințe de susan, Ou, Gluten, Muștar',
                  aditivi: 'Conservant: E252, E250, Antioxidant: E301',
                  nutri: { kcal: '262,38 kcal / 1098 kJ', grasimi: '20,49 g', saturate: '8,46 g', glucide: '7,99 g', zaharuri: '0,27 g', fibre: '0,37 g', proteine: '10,4 g', sare: '0,58 g' } },
                { id: 'the-cheese-burger', nume: 'The Cheese-Burger', gramaj: '350 g', lei: 5700, eur: 1086,
                  descriere: 'Carne de vită, cheddar, roșii, castraveți murați, ceapă roșie și albă, maioneză, cartofi prăjiți proaspeți',
                  ingrediente: 'Carne de vită crudă tocată 70% / 30% 150 g, chiflă albă simplă 80 g, roșii 35 g, sos maioneză 20 g, salată iceberg 20 g, castraveți murați 20 g, cheddar felii 20 g, ceapă roșie 10 g, ceapă albă crudă 10 g, sare de masă iodată 2 g, piper negru măcinat 1 g / cartofi prăjiți proaspeți',
                  alergeni: 'Soia, Alune, Lapte, Semințe de susan, Ou, Gluten, Muștar',
                  aditivi: 'Antioxidant: E300, Stabilizator: E415, Conservant: E385',
                  nutri: { kcal: '254,77 kcal / 1066 kJ', grasimi: '18,75 g', saturate: '6,87 g', glucide: '11,97 g', zaharuri: '0,72 g', fibre: '0,56 g', proteine: '8,33 g', sare: '1,26 g' } },
                { id: 'the-spicy', nume: 'The Spicy', gramaj: '400 g', lei: 6100, eur: 1162,
                  descriere: 'Picant · carne de vită, cheddar, salsa, ardei chili iute, ardei copt, ceapă, maioneză, cartofi prăjiți proaspeți',
                  ingrediente: 'Carne de vită crudă tocată 70% / 30% 150 g, chiflă albă simplă 80 g, salsa 38 g, roșii 35 g, maioneză 20 g, salată iceberg 20 g, cheddar felii 20 g, ceapă fulgi 10 g, ardei chili iute crud 10 g, ceapă roșie 10 g, ardei capia copt decojit [ardei capia, apă, sare, oțet din vin 0,7%, stabilizator: clorură de calciu, usturoi, îndulcitor: zaharină] 5 g, sare de masă iodată 2 g, piper negru măcinat 1 g / cartofi prăjiți proaspeți',
                  alergeni: 'Soia, Alune, Lapte, Semințe de susan, Ou, Gluten',
                  aditivi: 'Agent antiaglomerant: E509, Îndulcitor: E954, Conservant: E385, Antioxidant: E300, Stabilizator: E415',
                  nutri: { kcal: '253,6 kcal / 1061 kJ', grasimi: '14,71 g', saturate: '5,94 g', glucide: '12,87 g', zaharuri: '0,93 g', fibre: '0,63 g', proteine: '7,65 g', sare: '1,17 g' } },
                { id: 'the-truffle-burger', nume: 'The Truffle Burger', gramaj: '350 g', lei: 6900, eur: 1314,
                  descriere: 'Carne de vită, brânză pentru grill, ciuperci champignon, cremă de trufe, maioneză, cartofi prăjiți proaspeți',
                  ingrediente: 'Carne de vită crudă tocată 70% / 30% 150 g, chiflă albă simplă 80 g, brânză pentru grill [lapte de vacă integral, cheag, sare] 30 g, ciuperci champignon 25 g, maioneză 20 g, salată iceberg 20 g, cremă de trufe 13 g, ceapă albă crudă 10 g, sare de masă iodată 2 g, piper negru măcinat 1 g / cartofi prăjiți proaspeți',
                  alergeni: 'Soia, Alune, Lapte, Semințe de susan, Ou, Gluten, Muștar',
                  aditivi: 'Stabilizator: E415, Conservant: E385, Antioxidant: E300',
                  nutri: { kcal: '263,43 kcal / 1102 kJ', grasimi: '17,87 g', saturate: '7,17 g', glucide: '11,65 g', zaharuri: '0,37 g', fibre: '0,38 g', proteine: '8,89 g', sare: '1,32 g' } },
                { id: 'st-tropez', nume: 'St-Tropez', gramaj: '400 g', lei: 6700, eur: 1276,
                  descriere: 'Carne de vită, brânză camembert, dulceață de ceapă roșie, ceapă, usturoi, maioneză, cartofi prăjiți proaspeți',
                  ingrediente: 'Carne de vită crudă tocată 70% / 30% 150 g, chiflă albă simplă 80 g, dulceață de ceapă roșie 30 g, brânză camembert 30 g, maioneză 20 g, salată iceberg 20 g, ceapă fulgi 10 g, ceapă albă crudă 10 g, usturoi gătit 5 g, sare de masă iodată 2 g, piper negru măcinat 1 g / cartofi prăjiți proaspeți',
                  alergeni: 'Soia, Alune, Lapte, Semințe de susan, Ou, Gluten',
                  aditivi: 'Conservant: E385, Antioxidant: E300, Stabilizator: E415',
                  nutri: { kcal: '307,09 kcal / 1285 kJ', grasimi: '16,8 g', saturate: '6,66 g', glucide: '19,17 g', zaharuri: '4,32 g', fibre: '0,33 g', proteine: '8,71 g', sare: '1,24 g' } },
                { id: 'the-italian', nume: 'The Italian', gramaj: '350 g', lei: 6100, eur: 1162,
                  descriere: 'Carne de vită, mozzarella, parmezan, rucola, roșii uscate, busuioc, maioneză, cartofi prăjiți proaspeți',
                  ingrediente: 'Carne de vită tocată 70% / 30% gătită 150 g, chiflă albă simplă 80 g, roșii 35 g, rucola 25 g, maioneză 20 g, mozzarella [lapte de vacă, sare, culturi lactice, cheag] 20 g, parmezan ras [lapte crud de vacă, sare, cheag] 10 g, roșii uscate 5 g, busuioc crud 3 g, sare de masă iodată 2 g, piper negru măcinat 1 g / cartofi prăjiți proaspeți',
                  alergeni: 'Soia, Alune, Lapte, Semințe de susan, Ou, Gluten, Muștar',
                  aditivi: 'Antioxidant: E300, Conservant: E385, Stabilizator: E415',
                  nutri: { kcal: '205,04 kcal / 858 kJ', grasimi: '10,69 g', saturate: '4,19 g', glucide: '13,07 g', zaharuri: '1 g', fibre: '0,63 g', proteine: '12,76 g', sare: '1,29 g' } },
                { id: 'chicken', nume: 'Chicken', gramaj: '350 g', lei: 6000, eur: 1143,
                  descriere: 'Carne de pui, roșii, sos cocktail, salată de varză și morcov, ceapă sotată, maioneză, cartofi prăjiți proaspeți',
                  ingrediente: 'Carne de pui tocată (93% carne, 7% grăsime) 150 g, chiflă albă simplă 80 g, roșii 20 g, sos cocktail 20 g, salată iceberg 20 g, maioneză 18 g, morcov crud 10 g, ceapă albă crudă 10 g, varză crudă 10 g, ceapă galbenă sotată 10 g, sare de masă iodată 2 g / cartofi prăjiți proaspeți',
                  alergeni: 'Soia, Alune, Lapte, Semințe de susan, Ou, Gluten, Muștar',
                  aditivi: 'Stabilizator: E415, Conservant: E385, Antioxidant: E300',
                  nutri: { kcal: '138,33 kcal / 579 kJ', grasimi: '4,93 g', saturate: '1,19 g', glucide: '13,7 g', zaharuri: '1,43 g', fibre: '0,68 g', proteine: '9,15 g', sare: '1,19 g' } },
                { id: 'japanese', nume: 'Japanese', gramaj: '300 g', lei: 6600, eur: 1257,
                  descriere: 'Picant · carne de vită, sos teriyaki, wasabi, ciuperci champignon, cremă de trufe, maioneză, cartofi prăjiți proaspeți',
                  ingrediente: 'Carne de vită crudă tocată 70% / 30% 150 g, chiflă albă simplă 80 g, maioneză 20 g, salată iceberg 20 g, ciuperci champignon 20 g, sos teriyaki 18 g, cremă de trufe 10 g, ceapă fulgi 10 g, wasabi 10 g, ceapă albă crudă 10 g, sare de masă iodată 2 g, piper negru măcinat 1 g / cartofi prăjiți proaspeți',
                  alergeni: 'Soia, Alune, Lapte, Semințe de susan, Ou, Gluten',
                  aditivi: 'Agent de îngroșare: E420, Agenți de sechestrare: E330, Conservant: E385, Antioxidant: E300',
                  nutri: { kcal: '294,24 kcal / 1231 kJ', grasimi: '15,59 g', saturate: '5,51 g', glucide: '16,12 g', zaharuri: '1,12 g', fibre: '0,37 g', proteine: '7,75 g', sare: '1,76 g' } },
                { id: 'the-clasic', nume: 'The Clasic', gramaj: '300 g', lei: 5500, eur: 1048,
                  descriere: 'Carne de vită, roșii, castraveți murați, ceapă roșie și albă, maioneză, salată iceberg, cartofi prăjiți proaspeți',
                  ingrediente: 'Carne de vită crudă tocată 70% / 30% 150 g, chiflă albă simplă 80 g, roșii 30 g, castraveți murați 20 g, maioneză 20 g, salată iceberg 20 g, ceapă roșie 10 g, ceapă albă crudă 10 g, sare de masă iodată 2 g, piper negru măcinat 1 g / cartofi prăjiți proaspeți',
                  alergeni: 'Soia, Alune, Lapte, Semințe de susan, Ou, Gluten',
                  aditivi: 'Conservant: E385, Antioxidant: E300',
                  nutri: { kcal: '251,77 kcal / 1053 kJ', grasimi: '17,42 g', saturate: '6,38 g', glucide: '14,24 g', zaharuri: '0,54 g', fibre: '0,76 g', proteine: '8,02 g', sare: '1,29 g' } }
            ]
        },
        'bauturi': {
            nume: 'Băuturi',
            pagina: 'bauturi.html',
            poze: 'img/menu/bauturi/',
            alergeni: 'Pentru informații despre alergeni (de exemplu lapte sau sulfiți), vă rugăm să vă adresați personalului.',
            faraNutri: true,
            afisare: BAUTURI_AFISARE,
            produse: grupuri(SECTIUNI_BAUTURI, [
                ['Clasice', [
                    ['espresso', 'Espresso', '30 ml', 13],
                    ['espresso-lungo', 'Espresso Lungo', '60 ml', 14],
                    ['espresso-doppio', 'Espresso Doppio', '60 ml', 16],
                    ['espresso-macchiato', 'Espresso Macchiato', '50 ml', 15],
                    ['cappuccino', 'Cappuccino', '250 ml', 18],
                    ['cafe-latte', 'Cafe Latte', '200 ml', 20],
                    ['hot-chocolate', 'Hot Chocolate', '200 ml', 21, 'La alegere: neagră, cu lapte sau albă'],
                    ['tea', 'Tea', '200 ml', 21, 'La alegere: Herbal Chai, Jasmin, Wild Berry, Lemon Mint, Red Orange']
                ]],
                ['Specialități cu cafea', [
                    ['coffee-mojito', 'Coffee Mojito (rece)', '200 ml', 25, 'Espresso, miere, mentă, frișcă, lapte'],
                    ['caramel-punch', 'Caramel Punch (rece)', '200 ml', 24, 'Espresso, Nutella, sirop de caramel sărat, lapte, frișcă'],
                    ['irish-coffee', 'Irish Coffee (cald)', '200 ml', 26, 'Irish whiskey, zahăr brun, cafea, frișcă'],
                    ['french-delight', 'French Delight (cald)', '200 ml', 26, 'Cointreau, espresso, ciocolată neagră'],
                    ['coffee-frappe', 'Coffee Frappe (rece)', '200 ml', 26, 'Espresso, înghețată de vanilie, lapte, gheață, frișcă']
                ]],
                ['Sucuri & ape', [
                    ['pepsi', 'Pepsi', '250 ml', 14],
                    ['pepsi-max', 'Pepsi Max', '250 ml', 14],
                    ['pepsi-vintage', 'Pepsi Cola Vintage', '250 ml', 15],
                    ['mirinda', 'Mirinda', '250 ml', 14],
                    ['7up-zero', '7UP Zero', '250 ml', 14],
                    ['evervess-tonic', 'Evervess Tonic Water', '250 ml', 14],
                    ['lipton-peach', 'Lipton Peach', '250 ml', 15],
                    ['lipton-lemon', 'Lipton Lemon', '250 ml', 15],
                    ['prigat-nectar', 'Prigat Nectar', '250 ml', 14],
                    ['aqua-carpatica-plata', 'Aqua Carpatica plată', '250 ml', 13],
                    ['aqua-carpatica-minerala', 'Aqua Carpatica carbogazoasă', '250 ml', 13],
                    ['rockstar', 'Rockstar Energy Drink', '250 ml', 19]
                ]],
                ['Fresh & Limonade', [
                    ['fresh-orange', 'Fresh Orange Juice', '250 ml', 22, 'Suc proaspăt de portocale'],
                    ['fresh-grapefruit', 'Grapefruit Juice', '250 ml', 22, 'Suc proaspăt de grapefruit'],
                    ['mango-lemonade', 'Mango Lemonade', '400 ml', 25, 'Suc proaspăt de lămâie, piure de mango 100%, miere, apă'],
                    ['classic-lemonade', 'Classic Lemonade', '400 ml', 22, 'Suc proaspăt de lămâie, miere, apă'],
                    ['wild-lemonade', 'Wild Lemonade', '400 ml', 25, 'Suc proaspăt de lămâie, fructe de pădure proaspete și sirop, miere, apă'],
                    ['pineapple-lemonade', 'Pineapple Lemonade', '400 ml', 25, 'Suc proaspăt de lămâie, piure de ananas 100%, miere, apă'],
                    ['black-lemonade', 'Black Lemonade', '400 ml', 25, 'Suc proaspăt de lămâie, miere, cărbune activ, apă (detox)'],
                    ['spicy-lemonade', 'Spicy Lemonade', '400 ml', 25, 'Suc proaspăt de lămâie, condimente (ghimbir, scorțișoară, cardamom, nucșoară), sirop de vanilie, apă'],
                    ['mint-basil-lemonade', 'Mint & Basil Lemonade', '400 ml', 25, 'Suc proaspăt de lămâie, mentă, busuioc, miere, apă']
                ]],
                ['Cocktailuri fără alcool', [
                    ['blueberry-mojito', 'Blueberry Mojito', '200 ml', 25, 'Mentă, suc de lime, sirop de zahăr, afine proaspete și sirop, apă minerală'],
                    ['hawaiian-ginger-cooler', 'Hawaiian Ginger Cooler', '200 ml', 25, 'Zahăr, piure de mango 100%, mentă, lămâie, apă plată'],
                    ['sangrines', 'Sangrines', '200 ml', 25, 'Lime, portocală, suc de rodii'],
                    ['strawberry-coco-mojito', 'Strawberry Coco Mojito', '200 ml', 25, 'Sirop de căpșuni, lime, mentă, lapte de cocos'],
                    ['green-apple', 'Green Apple', '200 ml', 25, 'Zahăr, lime, suc de mere, Blue Curaçao']
                ]],
                ['Milkshake', [
                    ['snickers-milkshake', 'Snickers Milkshake', '300 ml', 26, 'Snickers, lapte, frișcă, vanilie'],
                    ['bounty-milkshake', 'Bounty Milkshake', '300 ml', 26, 'Bounty, lapte, frișcă'],
                    ['strawberry-milkshake', 'Strawberry Milkshake', '300 ml', 26, 'Piure de căpșuni, lapte, frișcă'],
                    ['oreo-milkshake', 'Oreo Milkshake', '300 ml', 26, 'Oreo, lapte, frișcă']
                ]],
                ['Bere', [
                    ['carlsberg-draft-400', 'Carlsberg draft 0,4 l', '400 ml', 16, '5,2% vol.'],
                    ['carlsberg-draft-250', 'Carlsberg draft 0,25 l', '250 ml', 11, '5,2% vol.'],
                    ['carlsberg-fara-alcool', 'Carlsberg fără alcool (sticlă)', '330 ml', 17],
                    ['bucur-draft-400', 'Bucur draft 0,4 l', '400 ml', 17, '5,2% vol.'],
                    ['bucur-draft-250', 'Bucur draft 0,25 l', '250 ml', 12, '5,2% vol.'],
                    ['tuborg-draft-400', 'Tuborg draft 0,4 l', '400 ml', 15, '5% vol.'],
                    ['tuborg-draft-250', 'Tuborg draft 0,25 l', '250 ml', 10, '5% vol.'],
                    ['tuborg-fara-alcool', 'Tuborg fără alcool (sticlă)', '330 ml', 16],
                    ['weihenstephaner', 'Weihenstephaner', '330 ml', 20, '5,4% vol.'],
                    ['bucur-black', 'Bucur Black', '350 ml', 18, '5,4% vol.'],
                    ['somersby', 'Somersby (sticlă)', '330 ml', 16, 'Mere, pere sau fructe de pădure · 4,5% vol.']
                ]],
                ['Vinuri albe', [
                    ['terra-romana-alb', 'Terra Romana Serve', '750 ml', 125, 'Sauvignon Blanc / Fetească Albă · 13% vol.'],
                    ['davino-iacob-alb', 'Davino – Iacob', '750 ml', 135, 'Sauvignon Blanc / Fetească Albă · 12,7% vol.'],
                    ['scaia-bianco', 'Scaia Bianco – Tenuta Sant’Antonio', '750 ml', 130, 'Garganega / Chardonnay · 12,5% vol.'],
                    ['ana-jidvei', 'Ana – Jidvei', '750 ml', 180, 'Sauvignon Blanc · 12,5% vol.'],
                    ['terra-romana-alb-pahar', 'Terra Romana (pahar)', '150 ml', 25, 'Sauvignon Blanc / Fetească Albă · 13,5% vol.'],
                    ['scaia-bianco-pahar', 'Scaia Bianco (pahar)', '150 ml', 26, 'Garganega / Chardonnay · 12,5% vol.']
                ]],
                ['Vinuri roze', [
                    ['terra-romana-roze', 'Terra Romana', '750 ml', 130, 'Fetească Neagră / Merlot · 13,5% vol.'],
                    ['bacanta-roze', 'Bacanta – Crama Gârboiu', '750 ml', 130, 'Fetească Neagră · 12,5% vol.'],
                    ['misterium-jidvei', 'Misterium – Jidvei', '750 ml', 140, 'Pinot Noir / Cabernet Sauvignon / Syrah · 12,5% vol.'],
                    ['averesti-roze', 'Averești', '750 ml', 130, 'Busuioacă de Averești · 13% vol.'],
                    ['terra-romana-roze-pahar', 'Terra Romana (pahar)', '150 ml', 26, 'Fetească Neagră / Merlot · 13% vol.'],
                    ['bacanta-roze-pahar', 'Bacanta – Crama Gârboiu (pahar)', '150 ml', 26, 'Fetească Neagră · 12,5% vol.']
                ]],
                ['Vinuri roșii', [
                    ['terra-romana-rosu', 'Terra Romana Serve', '750 ml', 125, 'Cabernet Sauvignon · 14% vol.'],
                    ['davino-iacob-rosu', 'Davino – Iacob', '750 ml', 135, 'Cabernet Sauvignon / Fetească Neagră · 14% vol.'],
                    ['primitivo-salento', 'Primitivo del Salento', '750 ml', 130, '13% vol.'],
                    ['terra-romana-rosu-pahar', 'Terra Romana (pahar)', '150 ml', 25, 'Cabernet Sauvignon · 14% vol.'],
                    ['primitivo-salento-pahar', 'Primitivo del Salento (pahar)', '150 ml', 26, '13% vol.']
                ]],
                ['Spumante', [
                    ['la-marca-prosecco', 'La Marca – Conegliano Valdobbiadene DOCG', '750 ml', 130, 'Glera · 11% vol.'],
                    ['martini-rose', 'Martini Rosé', '750 ml', 170],
                    ['moet-chandon-brut', 'Moët & Chandon Brut', '750 ml', 420],
                    ['laurent-perrier-brut', 'Laurent-Perrier Brut', '750 ml', 430],
                    ['la-marca-prosecco-pahar', 'La Marca Prosecco (pahar)', '150 ml', 26, 'Glera · 11% vol.']
                ]],
                ['Signature', [
                    ['bloody-mary', 'Bloody Mary', '250 ml', 34, 'Vodka, suc de roșii, suc de lămâie, sare, piper, sos Worcestershire, Tabasco · 9% vol.'],
                    ['pink-rum', 'Pink Rum', '250 ml', 34, 'Rom alb, suc de merișoare, sifon, Angostura · 9% vol.'],
                    ['mojito', 'Mojito', '250 ml', 34, 'Rom alb, sirop de zahăr, suc de lime, sifon, frunze de mentă · 9% vol.'],
                    ['poker-face', 'Poker Face', '250 ml', 34, 'Tequila, Cointreau, suc de ananas · 9% vol.'],
                    ['guilty-pleasure', 'Guilty Pleasure', '250 ml', 34, 'Aperol, vodka citron, lichior Passoã, suc de lime, suc de mere · 9% vol.'],
                    ['mai-tai', 'Mai Tai', '250 ml', 34, 'Rom alb, rom negru, Amaretto, suc de lime · 9% vol.']
                ]],
                ['Spritz', [
                    ['red-spritz', 'Red Spritz', '250 ml', 36, 'Martini Rosso, lămâie, zmeură, prosecco · 13% vol.'],
                    ['summer-spritz', 'Summer Spritz', '250 ml', 36, 'Limoncello, lămâie, mentă, prosecco · 13% vol.'],
                    ['gin-spritz', 'Gin Spritz', '250 ml', 36, 'Gin, lime, lavandă, prosecco · 13% vol.'],
                    ['aperol-spritz', 'Aperol Spritz', '250 ml', 36, 'Aperol, portocală, prosecco · 13% vol.'],
                    ['hugo', 'Hugo', '250 ml', 36, 'Lichior de soc, mentă, prosecco · 13% vol.']
                ]],
                ['Gin & Tonic', [
                    ['summer-gin', 'Summer Gin', '400 ml', 38, 'Gin, lichior de soc, fresh de lămâie, mentă, apă tonică · 12% vol.'],
                    ['mango-gin', 'Mango Gin', '400 ml', 38, 'Gin, piure de mango, apă tonică, piper roșu · 12% vol.'],
                    ['passion-gin', 'Passion Gin', '400 ml', 38, 'Gin, lichior de fructul pasiunii, fresh de lămâie, ginger beer · 12% vol.'],
                    ['quince-tonic', 'Quince Tonic', '400 ml', 38, 'Whitley Neill Quince Gin, portocală, apă tonică, lime, ghimbir · 12% vol.'],
                    ['british-choice', 'British Choice', '400 ml', 38, 'Whitley Neill Rhubarb & Ginger, apă tonică, lămâie, ghimbir · 12% vol.'],
                    ['pink-grapefruit-tonic', 'Pink Grapefruit Tonic', '400 ml', 38, 'Whitley Neill Pink Grapefruit, apă tonică, grapefruit, rozmarin · 12% vol.']
                ]],
                ['Short & Strong', [
                    ['colorado-bulldog', 'Colorado Bulldog', '100 ml', 30, 'Vodka, lichior de cafea, lapte, Pepsi Cola · 12% vol.'],
                    ['negroni', 'Negroni', '100 ml', 30, 'Gin, vermut dulce, Campari · 12% vol.'],
                    ['rusty-nail', 'Rusty Nail', '100 ml', 30, 'Scotch, Drambuie · 12% vol.']
                ]],
                ['Whisky', [
                    ['jack-daniels', 'Jack Daniel’s', '40 ml', 25, '40% vol.'],
                    ['famous-grouse', 'The Famous Grouse', '40 ml', 18, '40% vol.'],
                    ['jameson', 'Jameson', '40 ml', 20, '40% vol.'],
                    ['gentleman-jack', 'Gentleman Jack', '40 ml', 29, '40% vol.'],
                    ['johnnie-walker-black', 'Johnnie Walker Black Label', '40 ml', 27, '40% vol.'],
                    ['chivas-regal-12', 'Chivas Regal 12 Y.O.', '40 ml', 28],
                    ['jim-beam', 'Jim Beam', '40 ml', 23],
                    ['glenfiddich-12', 'Glenfiddich 12 Y.O.', '40 ml', 29, '40% vol.'],
                    ['jack-daniels-single-barrel', 'Jack Daniel’s Single Barrel', '40 ml', 30, '40% vol.']
                ]],
                ['Vodka, Rom & Gin', [
                    ['finlandia', 'Finlandia', '40 ml', 20, '40% vol.'],
                    ['grey-goose', 'Grey Goose', '40 ml', 37, '40% vol.'],
                    ['bacardi-superior', 'Bacardi Superior', '40 ml', 20, '40% vol.'],
                    ['bacardi-oakheart', 'Bacardi Oakheart', '40 ml', 20, '40% vol.'],
                    ['beefeater', 'Beefeater', '40 ml', 25, '40% vol.'],
                    ['jose-cuervo-silver', 'Jose Cuervo Silver', '40 ml', 20, '40% vol.'],
                    ['jose-cuervo-gold', 'Jose Cuervo Gold', '40 ml', 20, '40% vol.']
                ]],
                ['Coniac', [
                    ['remy-martin-vsop', 'Rémy Martin VSOP', '40 ml', 40, '40% vol.'],
                    ['remy-martin-xo', 'Rémy Martin XO', '40 ml', 90, '40% vol.'],
                    ['hennessy', 'Hennessy Fine Cognac', '40 ml', 43, '40% vol.']
                ]],
                ['Lichioruri', [
                    ['cointreau', 'Cointreau', '40 ml', 20, '40% vol.'],
                    ['amaretto-disaronno', 'Amaretto Disaronno', '40 ml', 20, '28% vol.'],
                    ['chambord', 'Chambord', '40 ml', 20, '16% vol.'],
                    ['limoncello', 'Limoncello', '40 ml', 20, '32% vol.'],
                    ['baileys', 'Baileys Irish Cream', '40 ml', 20, '17% vol.'],
                    ['passoa', 'Passoã', '40 ml', 20, '17% vol.'],
                    ['kahlua', 'Kahlúa', '40 ml', 20, '20% vol.']
                ]],
                ['Vermut & Bitter', [
                    ['martini-rosso', 'Martini Rosso', '40 ml', 20, '14% vol.'],
                    ['martini-bianco', 'Martini Bianco', '40 ml', 20, '14% vol.'],
                    ['campari', 'Campari', '40 ml', 20, '25% vol.'],
                    ['jagermeister', 'Jägermeister', '40 ml', 20, '35% vol.'],
                    ['aperol', 'Aperol', '40 ml', 20, '11% vol.'],
                    ['fernet-branca', 'Fernet-Branca', '40 ml', 20, '40% vol.'],
                    ['limoncello-bitter', 'Limoncello', '40 ml', 20, '20% vol.']
                ]]
            ])
        },
        'mancare': {
            nume: 'Mâncare',
            pagina: 'mancare.html',
            poze: 'img/menu/mancare/',
            produse: [].concat(
                cuGrup('Antreuri', [
                    { id: 'crunch-batata-chips', nume: 'Crunch Batata Chips', gramaj: '250 g', lei: 3900,
                      descriere: 'Cartofi dulci prăjiți, maioneză, sos thai sweet chilli, usturoi, coriandru',
                      ingrediente: 'Cartofi dulci prăjiți 150 g (din produs congelat), făină 50 g, maioneză 33 g, sos thai sweet chilli 13 g, usturoi crud 2 g, frunze de coriandru 2 g.' + DECONG,
                      alergeni: 'Gluten', aditivi: 'Agent de îngroșare: E415, Agent de afânare: E500, E450, Conservant: E385',
                      nutri: nv(322.75, 1350, 21.12, 3.04, 37.06, 7.69, 3.34, 3.16, 1.13) },
                    { id: 'crispy-cauliflower', nume: 'Crispy Cauliflower', gramaj: '250 g', lei: 4500,
                      descriere: 'Vegetarian · Picant · conopidă crocantă, sos hoisin, sos thai sweet chilli, sos chili iute, maioneză',
                      ingrediente: 'Conopidă 170 g, făină 30 g, maioneză 15 g, amidon de porumb 10 g, sos hoisin 10 g, sos thai sweet chilli 10 g, sos chili iute 5 g',
                      alergeni: 'Gluten, Dioxid de sulf, Soia, Ou', aditivi: 'Agent de îngroșare: E1442, Conservant: E385',
                      nutri: nv(126.72, 530, 5.3, 0.75, 16.85, 1.65, 1.67, 2.96, 0.91) },
                    { id: 'edamame', nume: 'Edamame', gramaj: '140 g', lei: 2800,
                      descriere: 'Vegan · păstăi de edamame, zeamă de lămâie, sare de mare',
                      ingrediente: 'Păstăi de edamame 122 g, zeamă de lămâie 15 g, sare de mare 3 g.' + DECONG,
                      alergeni: 'Soia',
                      nutri: nv(119.13, 498, 5.34, 0.79, 8.49, 0.27, 0.04, 10.06, 2.27) },
                    { id: 'chicken-wings-6', nume: 'Black Chicken Wings (6 buc.)', gramaj: '300 g', lei: 4400,
                      descriere: 'Picant · aripi de pui, sos dulce cu chilli, sos teriyaki, sos de soia, boia dulce, curry',
                      ingrediente: 'Aripi de pui 200 g, sos dulce cu chilli 20 g, sos teriyaki 20 g, făină 00 20 g, făină 20 g, sos maioneză 20 g, sos de soia puțin sărat 20 g, boia dulce 2 g, curry pudră 2 g, sare de masă iodată 1 g, piper negru măcinat 1 g',
                      alergeni: 'Soia, Semințe de susan, Muștar, Gluten, Alune, Ou', aditivi: 'Conservant: E260, Antioxidant: E300, Agent de îngroșare: E415, Conservant: E385',
                      nutri: nv(207.73, 869, 12.06, 2.9, 16.07, 4.99, 0.32, 14.11, 2.52) },
                    { id: 'chicken-wings-10', nume: 'Black Chicken Wings (10 buc.)', gramaj: '500 g', lei: 5400,
                      descriere: 'Picant · aripi de pui, sos dulce cu chilli, sos teriyaki, sos de soia, boia dulce, curry',
                      ingrediente: 'Aripi de pui, sos dulce cu chilli, sos teriyaki, făină 00, făină, sos maioneză, sos de soia puțin sărat, boia dulce, curry pudră, sare de masă iodată, piper negru măcinat',
                      alergeni: 'Soia, Semințe de susan, Muștar, Gluten, Alune, Ou', aditivi: 'Conservant: E260, Antioxidant: E300, Agent de îngroșare: E415, Conservant: E385',
                      nutri: nv(207.73, 869, 12.06, 2.9, 16.07, 4.99, 0.32, 14.11, 2.52) },
                    { id: 'el-chapo-tacos', nume: '„El Chapo” Tacos', gramaj: '200 g', lei: 4600,
                      descriere: 'Carne de porc gătită lent, salsa fresca, ceapă caramelizată, sos aioli-chipotle, sos cheddar, ardei iute roșu, tortilla',
                      ingrediente: 'Carne de porc gătită lent, salsa fresca, ceapă caramelizată, sos aioli-chipotle, sos cheddar, ardei iute roșu, tortilla',
                      nutri: nv(227, 950, 12, 4, 20, 3, 2, 10, 1.2) },
                    { id: 'spring-rolls', nume: 'Spring Rolls', gramaj: '240 g', lei: 5400,
                      descriere: 'Pui, creveți black tiger, varză, morcov, țelină, sos dulce-acrișor, sos de stridii',
                      ingrediente: 'Varză crudă 40 g, aluat foietaj 34 g (din produs congelat), morcov crud 34 g, piept de pui file 30 g, creveți black tiger 30 g (din produs congelat), țelină 22 g, sos dulce-acrișor 20 g, sos de stridii 20 g, tăiței din făină de orez 4 g, usturoi crud 2 g, ghimbir proaspăt 2 g, coriandru 2 g',
                      alergeni: 'Țelină, Moluște, Gluten, Pește, Crustacee', aditivi: 'Agenți de sechestrare: E330, Emulsifiant: E471',
                      nutri: nv(115.13, 482, 3.94, 1.8, 13.34, 3.09, 1.02, 7.11, 0.95) },
                    { id: 'crunchy-calamari', nume: 'Crunchy Calamari', gramaj: '250 g', lei: 6800,
                      descriere: 'Calamar crocant, sos sweet chilli, maioneză, lămâie, ghimbir',
                      ingrediente: 'Calamar tub 180 g (din produs congelat), făină 20 g, sos sweet chilli 12 g, sos maioneză 12 g, lămâie 5 g, ulei de măsline 5 g, ulei de floarea-soarelui 5 g, sos de soia 5 g, zahăr alb 2 g, ghimbir proaspăt 2 g, usturoi pudră 2 g.' + DECONG,
                      alergeni: 'Pește, Crustacee, Gluten, Muștar, Soia, Dioxid de sulf, Moluște', aditivi: 'Stabilizator: E331',
                      nutri: nv(171.13, 716, 7.84, 1.07, 12.04, 3.05, 0.13, 13.1, 1.62) },
                    { id: 'halloumi-skewers', nume: 'Halloumi Skewers', gramaj: '250 g', lei: 4500,
                      descriere: 'Frigărui de brânză halloumi, roșii, ardei, ceapă, ulei de măsline, usturoi',
                      ingrediente: 'Brânză halloumi 130 g, roșii 80 g, ardei 10 g, ceapă albă crudă 10 g, ulei de măsline 8 g, usturoi proaspăt 8 g, piper negru 2 g, sare de mare extrafină 2 g',
                      alergeni: 'Lapte',
                      nutri: nv(207.34, 868, 16.1, 7.89, 3.33, 1, 0.78, 11.77, 3.11) },
                    { id: 'mediterranean-eggplant', nume: 'Mediterranean Eggplant', gramaj: '300 g', lei: 5800,
                      descriere: 'Vegetarian · vânătă coaptă, panko, salsa de roșii, sos tahina, coriandru',
                      ingrediente: 'Vânătă coaptă, panko, salsa de roșii, sos tahina, coriandru',
                      nutri: nv(120, 500, 6, 1, 14, 3, 4, 3, 0.8) },
                    { id: 'feta-saganaki', nume: 'Feta Saganaki', gramaj: '150 g', lei: 3900,
                      descriere: 'Brânză feta în crustă de susan alb și negru, sirop de miere, mentă',
                      ingrediente: 'Brânză feta, făină, ou, susan alb, susan negru, piper roșu, sirop de miere, mentă',
                      nutri: nv(287, 1200, 17, 8, 22, 5, 2, 11, 1.5) }
                ]),
                cuGrup('Antreuri', [
                    { id: 'falafel-hummus', nume: 'Falafel-Hummus', gramaj: '450 g', lei: 6900,
                      descriere: 'Vegetarian · hummus cu tahini, falafel, cartofi chips, castraveți cornișon, măsline Kalamata',
                      ingrediente: 'Hummus cu tahini 200 g, cartofi chips 100 g, falafel 80 g, castraveți cornișon în oțet 35 g, măsline Kalamata cu sâmburi 35 g',
                      alergeni: 'Muștar, Semințe de susan', aditivi: 'Conservant: E260, Agenți transportatori: E270',
                      nutri: nv(214.33, 897, 15.28, 1.89, 17.01, 1.44, 4.68, 4.09, 1.13) },
                    { id: 'meat-hummus', nume: 'Meat-Hummus', gramaj: '450 g', lei: 6900,
                      descriere: 'Hummus cu tahini, carne de vită tocată, ceapă, semințe de pin, curcuma',
                      ingrediente: 'Hummus cu tahini 200 g, carne de vită crudă tocată 70% / 30% 150 g, ceapă albă crudă 50 g, condiment tahina 20 g, curcuma pudră 10 g, semințe de pin 10 g, ulei de măsline extravirgin 10 g',
                      alergeni: 'Semințe de susan, Alune',
                      nutri: nv(235.33, 985, 18.96, 5.36, 9.17, 1.74, 4.38, 8.62, 0.53) }
                ]),
                cuGrup('Supe & Salate', [
                    { id: 'daily-soup', nume: 'Daily Soup', gramaj: '350 ml', lei: 3200,
                      descriere: 'Supa zilei, proaspătă, pregătită în fiecare zi',
                      ingrediente: 'Proaspătă, pregătită în fiecare zi. Întreabă personalul care este supa zilei.',
                      nutri: null }
                ]),
                cuGrup('Supe & Salate', [
                    { id: 'quinoa-salad', nume: 'Quinoa Salad', gramaj: '400 g', lei: 5900,
                      descriere: 'Vegan · quinoa, conopidă, baby spanac, ceapă verde, rodie, merișoare, nuci pecan, migdale',
                      ingrediente: 'Quinoa albă 160 g, conopidă 80 g, baby spanac 50 g, ceapă verde 50 g, concentrat de rodii 40 g, merișoare confiate 20 g, nuci pecan 20 g, migdale fulgi 20 g, pătrunjel crud 10 g',
                      alergeni: 'Alune',
                      nutri: nv(181.2, 758, 7.99, 0.7, 22.7, 10.81, 2.87, 4.67, 0.23) },
                    { id: 'caesar-chicken-salad', nume: 'Caesar Chicken Salad', gramaj: '350 g', lei: 5900,
                      descriere: 'Salată iceberg, piept de pui, parmezan, crutoane, dressing, file de anșoa',
                      ingrediente: 'Salată iceberg 160 g, piept de pui file 140 g, parmezan ras 30 g, toast clasic 30 g, sos maioneză 30 g, file de anșoa în ulei de măsline 8 g, usturoi pudră 2 g',
                      alergeni: 'Soia, Pește, Muștar, Ou, Dioxid de sulf, Lapte', aditivi: 'Conservant: E385',
                      nutri: nv(175.21, 733, 9.65, 2.36, 7.15, 1.7, 0.58, 13.7, 0.72) },
                    { id: 'roast-beef-salad', nume: 'Roast Beef Salad', gramaj: '350 g', lei: 5900,
                      descriere: 'Salată mixtă, vită, sos de muștar cu miere, ceapă verde, roșii cherry, ridichi, susan negru',
                      ingrediente: 'Salată mixtă 140 g, vrăbioară de vită porționată congelată 80 g, sos de muștar cu miere 50 g, ceapă verde 50 g, roșii cherry 40 g, ceapă galbenă 20 g, ridichi 10 g, semințe de susan negru 10 g',
                      alergeni: 'Semințe de susan, Muștar, Țelină, Soia, Gluten', aditivi: 'Conservant: E385',
                      nutri: nv(119.38, 499, 8.08, 1.47, 6.88, 2.42, 0.72, 5.8, 0.22) },
                    { id: 'mexican-taco-salad', nume: 'Mexican Taco Salad', gramaj: '400 g', lei: 5900,
                      descriere: 'Picant · salată mixtă, piept de pui, avocado, ardei, roșii cherry, iaurt grecesc, tortilla',
                      ingrediente: 'Salată mixtă 140 g, piept de pui file 80 g, avocado 60 g, ardei 30 g, roșii cherry 30 g, iaurt grecesc 10% 30 g, tortilla 20 g, usturoi crud 5 g, curry pudră 3 g, sare de masă iodată 2 g',
                      alergeni: 'Alune, Lapte', aditivi: 'Corector de aciditate: E297, Antioxidant: E338',
                      nutri: nv(84.57, 354, 4, 0.91, 6.41, 0.64, 1.61, 6.16, 0.52) },
                    { id: 'halloumi-salad', nume: 'Halloumi', gramaj: '300 g', lei: 5900,
                      descriere: 'Brânză feta și halloumi, roșii, castraveți, ardei, măsline Kalamata, ceapă, ardei iute',
                      ingrediente: 'Brânză feta 80 g, brânză halloumi 70 g, roșii 50 g, castraveți 40 g, roșii cherry 35 g, ardei 30 g, măsline Kalamata cu sâmburi 20 g, ceapă albă crudă 20 g, ardei chili iute crud 5 g',
                      alergeni: 'Lapte', aditivi: 'Conservant: E260, Agenți transportatori: E270',
                      nutri: nv(153.27, 641, 11.58, 6.1, 4.16, 0.9, 0.69, 7.96, 2.07) },
                    { id: 'crispy-calamari-salad', nume: 'Crispy Calamari Salad', gramaj: '350 g', lei: 5900,
                      descriere: 'Baby calamar, mix de salată, ardei gras, ceapă roșie, ceapă crocantă, susan, dressing exotic spicy',
                      ingrediente: 'Baby calamar, mix de salată, ardei gras, ceapă roșie, ceapă crocantă, susan, chives, dressing exotic spicy.' + DECONG,
                      nutri: nv(130, 550, 8, 1, 8, 3, 2, 8, 1) },
                    { id: 'black-caesar-bacon', nume: 'Black Caesar Bacon', gramaj: '350 g', lei: 5900,
                      descriere: 'Salată iceberg, bacon afumat, parmezan, dressing, file de anșoa',
                      ingrediente: 'Salată iceberg 160 g, bacon afumat [piept de porc, sare, sirop de glucoză, aromă de fum] 120 g, parmezan ras 30 g, sos maioneză 30 g, file de anșoa în ulei de măsline 8 g, usturoi pudră 2 g',
                      alergeni: 'Soia, Pește, Muștar, Ou, Dioxid de sulf, Lapte', aditivi: 'Conservant: E252, E250, Antioxidant: E301',
                      nutri: nv(178.73, 748, 13.75, 4.61, 3.92, 1.38, 0.58, 8.5, 1.56) }
                ]),
                cuGrup('Carne', [
                    { id: 'cote-de-boeuf-schnitzel', nume: 'Cote de Boeuf Schnitzel', gramaj: '450 g', lei: 9800,
                      descriere: 'Șnițel de vită în pesmet panko',
                      ingrediente: 'Vrăbioară de vită 300 g (din produs congelat), pesmet panko 60 g, făină 00 30 g, albuș de ou 28 g, gălbenuș de ou 28 g, sare de masă iodată 2 g, piper negru măcinat 2 g.' + DECONG,
                      alergeni: 'Soia, Gluten, Alune', aditivi: 'Agent antiaglomerant: E535, Antioxidant: E300, Agent de încărcare: E516',
                      nutri: nv(178.05, 745, 7.2, 2.88, 15.73, 1.27, 0.18, 18.75, 0.84) },
                    { id: 'chicken-schnitzel', nume: 'Chicken Schnitzel', gramaj: '200 g', lei: 5200,
                      descriere: 'Șnițel din piept de pui în crustă de parmezan și pesmet cu ierburi',
                      ingrediente: 'Piept de pui file 140 g, parmezan ras 15 g, pesmet auriu cu plante aromatice 15 g, gălbenuș de ou 10 g, făină albă 000 10 g, albuș de ou 8 g, sare de masă iodată 1 g, piper negru măcinat 1 g',
                      alergeni: 'Gluten, Semințe de susan, Lapte, Soia, Ou, Alune', aditivi: 'Agent de afânare: E516, Agent antiaglomerant: E535, Antioxidant: E300',
                      nutri: nv(179.79, 752, 5.44, 2.08, 10.54, 0.17, 0.12, 20.68, 1.17) },
                    { id: 'chicken-shawarma', nume: '7 Spices Chicken Shawarma', gramaj: '400 g', lei: 7900,
                      descriere: 'Pulpă de pui cu 7 condimente, lipie, roșii, ceapă, rucola, ardei iute',
                      ingrediente: 'Pulpe de pui 180 g, lipie 100 g, roșii 40 g, ceapă galbenă 26 g, rucola 20 g, ardei verde iute 20 g, pătrunjel verde 5 g, condimente pentru shaorma și kebab 5 g, usturoi pudră 2 g, curry pudră 2 g',
                      alergeni: 'Semințe de susan, Muștar, Țelină, Lapte, Soia, Ou, Alune, Gluten', aditivi: 'Antioxidant: E300, Agent antiaglomerant: E535',
                      nutri: nv(208.44, 872, 7.94, 2.06, 20.73, 1.41, 1.27, 12.68, 1.13) },
                    { id: 'greek-souvlaki', nume: 'Greek Chicken Souvlaki', gramaj: '450 g', lei: 7900,
                      descriere: 'Pulpă de pui, lipie, salată, roșii, ceapă roșie, iaurt grecesc, oregano, cartofi prăjiți',
                      ingrediente: 'Pulpă de pui 200 g, lipie 100 g, salată mixtă 30 g, roșii 20 g, ceapă roșie 20 g, iaurt grecesc 15 g, ardei chili iute crud 8 g, suc de lămâie 5 g, oregano 2 g, cartofi prăjiți.' + DECONG,
                      alergeni: 'Lapte, Gluten',
                      nutri: nv(185.79, 777, 7.53, 1.88, 17.75, 1.12, 0.97, 10.17, 0.39) },
                    { id: 'crispy-chicken-buns', nume: 'Crispy Chicken Buns', gramaj: '350 g', lei: 7200,
                      descriere: 'Chiflă pufoasă, piept de pui crocant, salată, ceapă verde, ceapă roșie, sos chilli',
                      ingrediente: 'Chiflă albă pufoasă 160 g, piept de pui 100 g, salată mixtă 30 g, ceapă verde 20 g, ceapă roșie 20 g, sos chilli 18 g, coriandru 2 g.' + DECONG,
                      alergeni: 'Lapte, Gluten', aditivi: 'Stabilizator: E1442, Conservant: E260, Agent de afânare: E500',
                      nutri: nv(166.21, 695, 2, 0.44, 25.56, 4.55, 1.18, 11.35, 0.7) },
                    { id: 'jerusalem-mixt', nume: 'Jerusalem Mixt', gramaj: '450 g', lei: 8200,
                      descriere: 'Pulpă și ficat de pui sotate cu ceapă și condimente, pita, sos tahina, sos amba, cartofi prăjiți',
                      ingrediente: 'Pulpă și ficat de pui sotate cu ceapă și condimente, măsline și castraveți murați, cartofi prăjiți, sos tahina, pita, sos amba.' + DECONG,
                      nutri: nv(190, 800, 12, 2, 15, 2, 2, 8, 1.5) },
                    { id: 'entrecote', nume: 'Entrecote', gramaj: '500 g', lei: 14800,
                      descriere: 'Antricot de vită cu os, unt, sare de mare',
                      ingrediente: 'Antricot de vită cu os 470 g, unt 82% 28 g, sare de mare grunjoasă 2 g',
                      alergeni: 'Lapte', aditivi: 'Corector de aciditate: E500, Stabilizator: E331, Conservant: E262, Antioxidant: E300',
                      nutri: nv(274.5, 1149, 22.73, 11.07, 0.01, 0.01, 0, 17.3, 0.13) },
                    { id: 'beef-buns', nume: 'Beef Buns', gramaj: '350 g', lei: 7400,
                      descriere: 'Chiflă pufoasă, pulpă de vită, salată, ceapă verde, ceapă roșie, sos chilli',
                      ingrediente: 'Chiflă albă pufoasă 140 g, pulpă de vită 100 g, salată mixtă 20 g, ceapă verde 10 g, ceapă roșie 10 g, sos chilli 18 g, coriandru 2 g.' + DECONG,
                      alergeni: 'Lapte, Gluten', aditivi: 'Stabilizator: E1442, Conservant: E260, Agent de afânare: E500',
                      nutri: nv(166.21, 695, 1.54, 0.05, 25.38, 4.4, 0.77, 10.86, 0.59) },
                    { id: 'asian-chicken-pullet', nume: 'Asian Chicken Pullet', gramaj: '300 g', lei: 6600,
                      descriere: 'Pulpă de pui marinată teriyaki, maioneză, sos chilli',
                      ingrediente: 'Pulpă de pui 250 g, sos maioneză 30 g, sos de soia teriyaki pentru marinat 10 g, sos chilli 10 g',
                      alergeni: 'Lapte, Gluten, Muștar, Ou, Dioxid de sulf, Soia', aditivi: 'Antioxidant: E385, Stabilizator: E1442, Conservant: E260',
                      nutri: nv(255.47, 1069, 20.66, 4.57, 2.02, 1.51, 0.05, 14.09, 0.81) },
                    { id: 'tomahawk-porc', nume: 'Tomahawk de porc', gramaj: '450 g', lei: 9000,
                      descriere: 'Tomahawk de porc la grill, cartofi la cuptor, sos de ierburi aromate',
                      ingrediente: 'Tomahawk de porc la grill, servit cu cartofi la cuptor și sos de ierburi aromate.' + DECONG,
                      nutri: nv(203, 850, 12, 4, 15, 1, 2, 12, 0.8) },
                    { id: 'quesadilla', nume: 'Quesadilla', gramaj: '600 g', lei: 7800,
                      descriere: 'Picant · tortilla cu piept de pui, ardei gras, fasole roșie, porumb, guacamole, cartofi prăjiți',
                      ingrediente: 'Tortilla, piept de pui, ardei gras, fasole roșie, ceapă roșie, porumb, sare, piper, sos guacamole, cartofi prăjiți.' + DECONG,
                      nutri: nv(203, 850, 8, 1.5, 22, 3, 4, 8, 1.2) },
                    { id: 'muschi-vita-piper-verde', nume: 'Mușchi de vită cu sos de piper verde', gramaj: '420 g', lei: 14000,
                      descriere: 'Mușchi de vită, sparanghel sotat, sos de piper verde, cartofi Pont Neuf',
                      ingrediente: 'Mușchi de vită 200 g, sparanghel sotat 80 g, sos de piper verde 50 g, cartofi Pont Neuf 80 g.' + DECONG,
                      nutri: nv(155, 650, 7, 2, 10, 1, 2, 15, 0.8) },
                    { id: 'piept-pui-lamaie', nume: 'Piept de pui la cuptor cu sos de lămâie', gramaj: '320 g', lei: 6700,
                      descriere: 'Piept de pui la cuptor, sos de lămâie',
                      ingrediente: 'Piept de pui 250 g, sos de lămâie 80 g',
                      nutri: nv(117, 490, 3, 0.8, 1.5, 0.5, 0.2, 21, 0.2) }
                ]),
                cuGrup('Pește', [
                    { id: 'mediterranean-dorada', nume: 'Mediterranean Dorada', gramaj: '400 g', lei: 9200,
                      descriere: 'Doradă, cartofi fierți, sparanghel, roșii cherry, unt, ulei de măsline, usturoi',
                      ingrediente: 'Doradă gătită 220 g, cartofi fierți 60 g, sparanghel 50 g, roșii cherry 30 g, unt 82% 18 g, ulei de măsline extravirgin 10 g, usturoi crud 10 g, sare de masă iodată 2 g',
                      alergeni: 'Pește, Lapte', aditivi: 'Antioxidant: E300',
                      nutri: nv(148.1, 620, 7.97, 2.97, 4.66, 0.4, 0.76, 13.86, 1) },
                    { id: 'fish-chips', nume: 'Fish & Chips', gramaj: '320 g', lei: 7200,
                      descriere: 'Doradă în aluat crocant cu bere, cartofi wedges, sos cu capere și castraveți murați',
                      ingrediente: 'Doradă 100 g, cartofi wedges congelați 80 g, făină 40 g, sos maioneză 10 g, bere [apă, malț din orz, hamei] 10 g, iaurt 3,5% 5 g, ceapă roșie 5 g, castraveți murați 5 g, capere 3 g, sare de masă iodată 1 g, boia dulce 1 g',
                      alergeni: 'Pește, Gluten, Lapte, Muștar, Ou', aditivi: 'Antioxidant: E300, Conservant: E385',
                      nutri: nv(179.62, 752, 5.8, 1.18, 19.81, 0.6, 0.92, 11.39, 1.56) },
                    { id: 'salmon-teriyaki', nume: 'Salmon Teriyaki', gramaj: '450 g', lei: 11000,
                      descriere: 'Somon la grătar, paste din orez fără gluten, sos teriyaki cu trufe, ciuperci, broccoli, fasole verde',
                      ingrediente: 'File de somon la grătar 200 g, paste stellini din orez, fără gluten 100 g, sos teriyaki cu pastă de trufe 50 g, ciuperci champignon 30 g, broccoli congelat 30 g, fasole verde congelată 30 g',
                      alergeni: 'Soia, Semințe de susan, Pește', aditivi: 'Conservant: E262, Agent de îngroșare: E1442, Antioxidant: E300',
                      nutri: nv(190.38, 797, 4.82, 0.77, 20.28, 1.89, 0.64, 13.55, 1.7) },
                    { id: 'somon-grill', nume: 'Somon Grill', gramaj: '200 g', lei: 7900,
                      descriere: 'File de somon la grătar, lămâie',
                      ingrediente: 'File de somon la grătar 180 g, lămâie 20 g',
                      alergeni: 'Pește',
                      nutri: nv(168.5, 705, 8.66, 1.39, 1.13, 0.34, 0.28, 21.81, 1.1) },
                    { id: 'fritto-misto', nume: 'Fritto Misto (2 persoane)', gramaj: '750 g', lei: 12500,
                      descriere: 'Picant · platou crocant cu inele de calamar, creveți, file de doradă, cartofi pai dulci, sos aioli, sosul casei',
                      ingrediente: 'Platou prăjit și crocant cu inele de calamar, creveți, file de doradă, cartofi pai dulci, lămâie, sos aioli de usturoi, sosul casei spicy.' + DECONG,
                      nutri: nv(203, 850, 12, 2, 18, 3, 2, 8, 1.2) }
                ]),
                cuGrup('Paste & Wok', [
                    { id: 'black-tiger-pasta', nume: 'Black Tiger Casarecce Pasta', gramaj: '400 g', lei: 8800,
                      descriere: 'Paste casarecce, creveți black tiger, smântână, sparanghel, ciuperci',
                      ingrediente: 'Creveți black tiger 120 g, smântână vegetală 24% 100 g, paste casarecce 80 g, sos de pește 60 g, sparanghel 20 g, ciuperci champignon 20 g.' + DECONG,
                      alergeni: 'Pește, Crustacee, Gluten, Lapte', aditivi: 'Agent de îngroșare: E420',
                      nutri: nv(173.45, 726, 7.82, 4.91, 15.43, 1.57, 0.16, 9.84, 3.04) },
                    { id: 'mac-cheese', nume: 'Mac & Cheese', gramaj: '500 g', lei: 6200,
                      descriere: 'Paste melcișori, cheddar maturat, bacon afumat, parmezan, unt',
                      ingrediente: 'Paste melcișori 100 g, brânză cheddar maturată 60 g, bacon afumat [piept de porc, sare, sirop de glucoză, aromă de fum] 50 g, smântână vegetală 24% 40 g, parmezan ras [lapte crud de vacă, sare, cheag] 30 g, unt 82% 20 g',
                      alergeni: 'Soia, Lapte, Gluten', aditivi: 'Conservant: E252, E250, Antioxidant: E301',
                      nutri: nv(366.67, 1534, 25.03, 18.1, 27.65, 1.45, 0, 15.89, 1.44) },
                    { id: 'rigatoni-arrabbiata', nume: 'Rigatoni Arrabbiata', gramaj: '350 g', lei: 5900,
                      descriere: 'Picant · paste penne rigate, sos de roșii, roșii cherry, parmezan, pesto, fulgi de ardei iute',
                      ingrediente: 'Paste penne rigate bio 120 g, sos de roșii 100 g, roșii cherry 60 g, parmezan ras 30 g, sos pesto de busuioc 20 g, fulgi de ardei roșu 10 g, usturoi crud 10 g',
                      alergeni: 'Alune, Gluten, Lapte', aditivi: 'Corector de aciditate: E330',
                      nutri: nv(246.8, 1033, 5.19, 1.84, 31.65, 2.68, 0.56, 7.71, 0.77) },
                    { id: 'creamy-chicken-rigatoni', nume: 'Creamy Chicken & Spinach Rigatoni', gramaj: '450 g', lei: 6900,
                      descriere: 'Picant · paste rigatoni, piept de pui, smântână, spanac proaspăt, vin alb, parmezan',
                      ingrediente: 'Paste rigatoni 150 g, piept de pui 100 g, smântână lichidă 80 ml, spanac proaspăt 60 g, vin alb 30 ml, usturoi 20 g, pepperoncini 3 g, parmezan, sare de masă iodată 2 g, piper negru măcinat 2 g',
                      alergeni: 'Alune, Gluten, Lapte', aditivi: 'Corector de aciditate: E330',
                      nutri: nv(653.74, 2735, 7.34, 3.29, 23.87, 1.92, 1.32, 10.88, 1.14) }
                ]),
                cuGrup('Paste & Wok', [
                    { id: 'pad-thai', nume: 'Pad Thai', gramaj: '550 g', lei: 7200,
                      descriere: 'Tăiței de orez, piept de pui, ou, legume, sos de stridii, sos de soia, alune',
                      ingrediente: 'Piept de pui file 120 g, tăiței din făină de orez 120 g, morcov crud 30 g, varză crudă 30 g, ceapă verde 30 g, sos de stridii 30 g, sos de soia 20 g, usturoi crud 20 g, alune de pădure coapte cu sare 20 g, sos thai sweet chilli 20 g, albuș de ou 15 g, gălbenuș de ou 15 g',
                      alergeni: 'Ou, Semințe de susan, Muștar, Alune, Arahide, Moluște, Gluten, Soia', aditivi: 'Agent de îngroșare: E415',
                      nutri: nv(185.91, 778, 4.88, 0.75, 23.5, 2.73, 1.42, 10.13, 1.98) },
                    { id: 'butter-chicken', nume: 'Indian Butter Chicken', gramaj: '450 g', lei: 7400,
                      descriere: 'Piept de pui în sos cremos de roșii și curry, orez basmati, chutney de mango',
                      ingrediente: 'Piept de pui file 150 g, orez basmati integral 120 g, smântână pentru gătit 33% [smântână din lapte de vacă 99%, stabilizator: caragenan] 70 g, pastă de tomate 40 g, iaurt grecesc 10% 40 g, chutney de mango 20 g, curry pudră 15 g, suc de lime 13 g, usturoi crud 10 g, ghimbir proaspăt 10 g, coriandru 10 g, sare de masă iodată 2 g',
                      alergeni: 'Alune, Lapte', aditivi: 'Conservant: E385',
                      nutri: nv(212.94, 891, 7.45, 3.9, 7.28, 4.3, 0.34, 11.97, 0.55) },
                    { id: 'saigon-spicy-beef', nume: 'Saigon Spicy Beef', gramaj: '500 g', lei: 7400,
                      descriere: 'Picant · vită, orez basmati, praz, ardei chili iute, sos de soia, ceapă',
                      ingrediente: 'Orez basmati integral 150 g, vrăbioară de vită 100 g (din produs congelat), praz 70 g, sos de soia 20 g, ardei chili iute crud 20 g, amidon de porumb 20 g, gălbenuș de ou 20 g, ceapă galbenă 20 g, ulei de floarea-soarelui 20 g, zahăr brun 10 g',
                      alergeni: 'Ou, Soia, Gluten',
                      nutri: nv(245.78, 1028, 8.14, 1.93, 9.51, 3.27, 0.5, 9.46, 0.81) },
                    { id: 'tokyo-beef-noodles', nume: 'Tokyo Beef Noodles', gramaj: '450 g', lei: 7400,
                      descriere: 'Vită, spaghete, ciuperci, dovlecei, ceapă, sos teriyaki, susan',
                      ingrediente: 'Vrăbioară de vită porționată congelată 120 g, spaghete 100 g, ceapă roșie 30 g, ciuperci brune 30 g, dovlecei 30 g, ceapă verde 30 g, sos de soia 20 g, sos teriyaki 20 g, ciuperci champignon 20 g, semințe de susan 20 g, ulei de susan 10 g, usturoi proaspăt 10 g, ghimbir proaspăt 10 g',
                      alergeni: 'Semințe de susan, Gluten', aditivi: 'Agent de îngroșare: E415',
                      nutri: nv(186.09, 779, 6.8, 1.59, 20.48, 2.28, 1.09, 11.2, 1.25) },
                    { id: 'tandoori-chicken', nume: 'Indian Tandoori Chicken', gramaj: '450 g', lei: 7400,
                      descriere: 'Picant · frigărui de pulpă de pui marinate în iaurt și condimente tandoori, lipie, orez, sos de iaurt',
                      ingrediente: 'Frigărui din pulpă de pui marinate în iaurt și condimente tandoori, lipie, orez cu alune și stafide, sos de iaurt cu lime și mentă',
                      nutri: nv(203, 850, 7, 2, 25, 4, 2, 10, 0.8) }
                ]),
                cuGrup('Garnituri', [
                    { id: 'green-salad', nume: 'Green Salad', gramaj: '150 g', lei: 2000,
                      descriere: 'Vegan · valeriană, iceberg, spanac, rucola, roșii cherry, ulei de măsline, oțet balsamic',
                      ingrediente: 'Valeriană 30 g, salată iceberg 30 g, spanac 30 g, roșii cherry 20 g, rucola 20 g, ulei de măsline extravirgin 10 g, suc de lămâie 10 g, oțet balsamic cu miere 10 g',
                      nutri: nv(68.8, 288, 6.32, 0.89, 4.53, 2.88, 1.11, 1.17, 0.03) },
                    { id: 'baked-potatoes', nume: 'Baked Potatoes', gramaj: '200 g', lei: 2500,
                      descriere: 'Cartofi la cuptor cu ulei de măsline, usturoi, rozmarin, cimbru, busuioc',
                      ingrediente: 'Cartofi albi 180 g, ulei de măsline extravirgin 10 g, usturoi crud 4 g, busuioc verde 2 g, rozmarin proaspăt 2 g, sare de masă iodată 1 g, cimbru verde 1 g',
                      aditivi: 'Antioxidant: E300',
                      nutri: nv(108.11, 452, 4.74, 0.71, 15.05, 1.04, 2.44, 1.74, 0.52) },
                    { id: 'onion-rings', nume: 'Onion Rings', gramaj: '200 g', lei: 2400,
                      descriere: 'Inele de ceapă în pesmet',
                      ingrediente: 'Ceapă albă, pesmet, făină, curcuma, boia dulce, lapte, sare de masă iodată, piper negru',
                      alergeni: 'Gluten, Soia, Muștar, Alune, Lapte', aditivi: 'Antioxidant: E300',
                      nutri: nv(72, 300, 0.5, 0.1, 14, 1, 1.5, 2, 5) },
                    { id: 'spicy-home-fries', nume: 'Spicy Home Fries', gramaj: '300 g', lei: 2600,
                      descriere: 'Picant · cartofi, maioneză, sos chili iute',
                      ingrediente: 'Cartofi albi 180 g, maioneză 60 g, amidon de porumb 40 g, sos chili iute 20 g',
                      alergeni: 'Soia, Semințe de susan, Alune', aditivi: 'Conservant: E385',
                      nutri: nv(167.67, 702, 6.78, 1.36, 24.54, 1.89, 1.56, 1.1, 0.81) },
                    { id: 'asian-pickles', nume: 'Asian Pickles', gramaj: '200 g', lei: 2400,
                      descriere: 'Vegetarian · conopidă, morcov, gulie și varză murate, ardei iute',
                      ingrediente: 'Conopidă 40 g, morcov 40 g, gulie 40 g, varză 40 g, lămâie 10 g, oțet de mere 10 g, zahăr alb 5 g, ardei chili iute 5 g, usturoi 5 g, sare de masă iodată 5 g',
                      aditivi: 'Corector de aciditate: E260, Antioxidant: E300',
                      nutri: nv(40.33, 169, 0.25, 0.02, 8.69, 4.88, 2.53, 1.51, 2.5) },
                    { id: 'cartofi-prajiti', nume: 'Cartofi prăjiți proaspeți', gramaj: '160 g', lei: 1800,
                      descriere: 'Vegetarian · cartofi prăjiți, sare',
                      ingrediente: 'Cartofi 158 g, sare de masă iodată 2 g.' + DECONG,
                      aditivi: 'Antioxidant: E300',
                      nutri: nv(138.25, 578, 5.93, 0.69, 17.78, 0.49, 0, 1.98, 1.28) },
                    { id: 'wok-vegetables', nume: 'Wok Vegetables', gramaj: '230 g', lei: 3200,
                      descriere: 'Vegetarian · ardei gras, broccoli, fasole verde, sos teriyaki, ulei de susan, susan',
                      ingrediente: 'Ardei gras roșu 45 g, broccoli 45 g, fasole verde 45 g, sos teriyaki 30 g, ulei de susan 10 g, semințe de susan 5 g.' + DECONG,
                      alergeni: 'Soia, Semințe de susan, Alune', aditivi: 'Conservant: E385',
                      nutri: nv(106.42, 445, 7.11, 1.05, 6.1, 3.77, 1.99, 2.96, 1.78) },
                    { id: 'teriyaki-home-fries', nume: 'Teriyaki Home Fries', gramaj: '300 g', lei: 2600,
                      descriere: 'Vegetarian · cartofi, sos teriyaki, sos thai sweet chilli',
                      ingrediente: 'Cartofi albi 180 g, sos teriyaki 60 g, amidon de porumb 40 g, sos thai sweet chilli 20 g',
                      alergeni: 'Soia, Semințe de susan', aditivi: 'Agent de îngroșare: E1442, Corector de aciditate: E260, Conservant: E385',
                      nutri: nv(118.8, 497, 0.55, 0.07, 25.65, 3.8, 1.58, 2.37, 2.28) },
                    { id: 'dutch-fries-cheddar', nume: 'Dutch Fries Cheddar', gramaj: '300 g', lei: 2600,
                      descriere: 'Cartofi prăjiți cu sos de cheddar, unt, ceapă verde',
                      ingrediente: 'Cartofi fry’n’dip 200 g, cheddar 50 g, unt 82% 23 g, făină albă 000 20 g, ceapă verde 5 g, sare de masă iodată 2 g.' + DECONG,
                      alergeni: 'Gluten, Lapte', aditivi: 'Antioxidant: E300, Colorant: E160e',
                      nutri: nv(242.13, 1013, 14.95, 8.23, 6.43, 0.61, 0.2, 6.67, 1) },
                    { id: 'pita', nume: 'Pita', gramaj: '1 buc.', lei: 600,
                      descriere: '', ingrediente: '',
                      nutri: null },
                    { id: 'dutch-fries-garlic-parmezan', nume: 'Dutch Fries Garlic & Parmezan', gramaj: '300 g', lei: 2600,
                      descriere: 'Cartofi prăjiți cu unt, usturoi, parmezan, pătrunjel',
                      ingrediente: 'Cartofi fri’style 200 g, unt 82% 60 g, parmezan ras [lapte crud de vacă, sare, cheag] 20 g, usturoi proaspăt 15 g, pătrunjel 3 g, sare de masă iodată 2 g.' + DECONG,
                      alergeni: 'Gluten, Lapte', aditivi: 'Antioxidant: E300',
                      nutri: nv(293.54, 1228, 22.3, 12.5, 17.75, 0.6, 0.14, 4.11, 1.28) }
                ]),
                cuGrup('Platouri (4 persoane)', [
                    { id: 'platou-antreu', nume: 'Platou antreu (4 persoane)', gramaj: '1400 g', lei: 29500,
                      descriere: 'Picant · Spring rolls, crunchy calamari, frigărui de halloumi, chips de batata, conopidă crocantă, Black chicken wings',
                      ingrediente: 'Spring rolls, crunchy calamari, frigărui de halloumi, crunchy batata chips, crispy cauliflower, Black chicken wings (6 buc.).' + DECONG,
                      nutri: nv(227, 950, 13, 3, 20, 2, 3, 8, 1.2) },
                    { id: 'platou-burgeri', nume: 'Platou burgeri (4 persoane)', gramaj: '1900 g', lei: 23800,
                      descriere: 'Picant · The Black, The Spicy, The Cheese-Burger, The Clasic, sos Dutch de usturoi, 2 porții de cartofi prăjiți',
                      ingrediente: 'The Black, The Spicy, The Cheese-Burger, The Clasic, sos Dutch de usturoi, cartofi prăjiți x 2.' + DECONG,
                      nutri: nv(263, 1100, 15, 3, 25, 2, 3, 5, 1.2) },
                    { id: 'platou-fel-principal', nume: 'Platou fel principal (4 persoane)', gramaj: '2000 g', lei: 38600,
                      descriere: 'Pork neck, Greek chicken souvlaki, Asian chicken pullet, Cote de boeuf schnitzel, Dutch fries cheddar, Asian pickles, Teriyaki home fries',
                      ingrediente: 'Pork neck, Greek chicken souvlaki, Asian chicken pullet, Cote de boeuf schnitzel, Dutch fries cheddar, Asian pickles, Teriyaki home fries.' + DECONG,
                      nutri: nv(215, 900, 12, 4, 15, 3, 2, 12, 1.5) }
                ]),
                cuGrup('Combo (2 persoane)', [
                    { id: 'combo-supreme', nume: 'Combo Supreme (2 persoane)', gramaj: '1200 g', lei: 14000,
                      descriere: 'Picant · 2 mini cheeseburgeri, 6 aripioare cu sos teriyaki, 2 mozzarella sticks cu sos de miere, cartofi prăjiți proaspeți, sos cheddar, sos picant al casei, 2 băuturi incluse (Pepsi sau apă)',
                      ingrediente: '2 mini cheeseburgeri, 6 aripioare cu sos teriyaki, 2 mozzarella sticks cu sos de miere, cartofi prăjiți proaspeți, sos cheddar, sos picant al casei. Include 2 băuturi la alegere: sucuri din gama Pepsi sau apă.',
                      nutri: null }
                ]),
                cuGrup('Kids (evenimente 10+ copii)', [
                    { id: 'kids-maxi-clasic', nume: 'Meniu Maxi Clasic Burger', gramaj: '460 g', lei: 5500,
                      descriere: 'Burger din carne de vită Black Angus, roșii, ceapă roșie, castraveți murați, salată iceberg, maioneză, cartofi prăjiți',
                      ingrediente: 'Burger din carne de vită Black Angus, roșii, ceapă roșie, castraveți murați, salată iceberg, maioneză, cartofi prăjiți.' + DECONG,
                      nutri: nv(250, 1050, 15, 4, 20, 3, 2, 10, 1.2) },
                    { id: 'kids-maxi-cheese', nume: 'Meniu Maxi Cheese Burger', gramaj: '500 g', lei: 5700,
                      descriere: 'Burger din carne de vită Black Angus, cheddar, roșii, ceapă roșie, castraveți murați, salată iceberg, maioneză, cartofi prăjiți',
                      ingrediente: 'Burger din carne de vită Black Angus, cheddar, roșii, ceapă roșie, castraveți murați, salată iceberg, maioneză, cartofi prăjiți.' + DECONG,
                      nutri: nv(250, 1050, 15, 5, 20, 3, 2, 12, 1.2) },
                    { id: 'kids-maxi-strips', nume: 'Meniu Maxi Strips de pui', gramaj: '360 g', lei: 5300,
                      descriere: 'Piept de pui în pesmet crocant, ketchup',
                      ingrediente: 'Piept de pui, pesmet crocant, ketchup.',
                      nutri: nv(203, 850, 7, 1.5, 15, 3, 1, 20, 1.2) },
                    { id: 'kids-mini-clasic', nume: 'Meniu Mini Clasic', gramaj: '230 g', lei: 3000,
                      descriere: 'Burger din carne de vită, roșii, ceapă roșie, castraveți, salată iceberg, maioneză, cartofi prăjiți',
                      ingrediente: 'Burger din carne de vită, roșii, ceapă roșie, castraveți, salată iceberg, maioneză, cartofi prăjiți.',
                      nutri: nv(239, 1000, 15, 3.5, 20, 3, 2, 8, 0.8) },
                    { id: 'kids-mini-cheese', nume: 'Meniu Mini Cheese Burger', gramaj: '250 g', lei: 3200,
                      descriere: 'Burger din carne de vită Black Angus, cheddar, roșii, ceapă roșie, castraveți murați, maioneză, cartofi prăjiți',
                      ingrediente: 'Burger din carne de vită Black Angus, cheddar, roșii, ceapă roșie, castraveți murați, maioneză, cartofi prăjiți.' + DECONG,
                      nutri: nv(250, 1050, 17, 6, 15, 2, 2, 12, 1.2) },
                    { id: 'kids-mini-strips', nume: 'Meniu Mini Strips de pui', gramaj: '250 g', lei: 3000,
                      descriere: 'Piept de pui în pesmet crocant, ketchup, cartofi prăjiți',
                      ingrediente: 'Piept de pui, pesmet crocant, ketchup, cartofi prăjiți.' + DECONG,
                      nutri: nv(227, 950, 10, 2, 20, 2, 2, 15, 1) }
                ])
            )
        }
    };

    // ---- Băuturile se împart în două meniuri (două pagini) ----
    // Toate băuturile sunt scrise mai sus, la 'bauturi'; aici se despart după secțiune.
    // Codurile băuturilor rămân aceleași, deci „Lista mea” salvată pe telefon merge în continuare.
    // Fiecare meniu = o pagină (bauturi-<cod>.html) + căsuța ei pe bauturi.html (img/menu/categories/bauturi-<cod>.jpg).
    // Butoanele de sus din fiecare pagină sunt tipurile din secțiunea respectivă (la Vin: albe, roze, roșii, spumante).
    var MENIURI_BAUTURI = {
        'bauturi-cafea':       { nume: 'Cafea & Ceai',          pagina: 'bauturi-cafea.html',       sectiuni: ['Cafea & Ceai'] },
        'bauturi-racoritoare': { nume: 'Răcoritoare',           pagina: 'bauturi-racoritoare.html', sectiuni: ['Răcoritoare'] },
        'bauturi-mocktails':   { nume: 'Mocktails & Milkshake', pagina: 'bauturi-mocktails.html',   sectiuni: ['Mocktails & Milkshake'] },
        'bauturi-bere':        { nume: 'Bere',                  pagina: 'bauturi-bere.html',        sectiuni: ['Bere'] },
        'bauturi-vin':         { nume: 'Vin',                   pagina: 'bauturi-vin.html',         sectiuni: ['Vin'] },
        'bauturi-cocktailuri': { nume: 'Cocktailuri',           pagina: 'bauturi-cocktailuri.html', sectiuni: ['Cocktailuri'] },
        'bauturi-spirtoase':   { nume: 'Spirtoase',             pagina: 'bauturi-spirtoase.html',   sectiuni: ['Spirtoase'] }
    };
    // ---- Mâncarea se împarte la fel: un meniu (o pagină mancare-<cod>.html) pe secțiune ----
    // Poza căsuței de pe mancare.html: img/menu/categories/mancare-<cod>.jpg
    var MENIURI_MANCARE = {
        'mancare-antreuri':    { nume: 'Antreuri',              pagina: 'mancare-antreuri.html',    sectiuni: ['Antreuri'] },
        'mancare-supe-salate': { nume: 'Supe & Salate',         pagina: 'mancare-supe-salate.html', sectiuni: ['Supe & Salate'] },
        'mancare-carne':       { nume: 'Carne',                 pagina: 'mancare-carne.html',       sectiuni: ['Carne'] },
        'mancare-peste':       { nume: 'Pește',                 pagina: 'mancare-peste.html',       sectiuni: ['Pește'] },
        'mancare-paste-wok':   { nume: 'Paste & Wok',           pagina: 'mancare-paste-wok.html',   sectiuni: ['Paste & Wok'] },
        'mancare-garnituri':   { nume: 'Garnituri',             pagina: 'mancare-garnituri.html',   sectiuni: ['Garnituri'] },
        'mancare-platouri':    { nume: 'Platouri & Meniuri',    pagina: 'mancare-platouri.html',    sectiuni: ['Platouri (4 persoane)', 'Combo (2 persoane)', 'Kids (evenimente 10+ copii)'] }
    };

    // Înlocuiește categoria `cheie` cu meniurile din `meniuri`, pe aceeași poziție (ordinea din „Lista mea”).
    function imparte(cheie, meniuri) {
        var toate = CATEGORII[cheie], noi = {};
        Object.keys(CATEGORII).forEach(function (k) {
            if (k !== cheie) { noi[k] = CATEGORII[k]; return; }
            Object.keys(meniuri).forEach(function (m) {
                var def = meniuri[m], c = {};
                Object.keys(toate).forEach(function (x) { c[x] = toate[x]; });
                c.nume = def.nume;
                c.pagina = def.pagina;
                c.butoaneDupaTip = true;
                c.produse = toate.produse.filter(function (p) { return def.sectiuni.indexOf(p.sectiune || p.grup) !== -1; });
                noi[m] = c;
            });
        });
        Object.keys(CATEGORII).forEach(function (k) { delete CATEGORII[k]; });
        Object.keys(noi).forEach(function (k) { CATEGORII[k] = noi[k]; });
    }
    imparte('bauturi', MENIURI_BAUTURI);
    imparte('mancare', MENIURI_MANCARE);

    var ALERGENI_IMPLICIT = 'Conține alergeni – detalii la personal';
    var CHEIE = 'black-lista-mea';
    var VALABIL_ORE = 6;

    // ---- limba: paginile -en.html au <html lang="en"> și încarcă înainte js/meniu-en.js ----
    var EN = document.documentElement.lang === 'en';
    var T = EN ? {
        toate: 'All', sectiuni: 'Sections', detalii: ' – details', scoate: 'Remove one ', adauga: 'Add ', inLista: ' to your list',
        inclus: ' · included · ', lista: 'My list · ', produs: ' item', produse: ' items',
        alergeni: 'Contains allergens – please ask our staff',
        nutri: ['Energy', 'Fat', 'of which saturates', 'Carbohydrate', 'of which sugars', 'Fibre', 'Protein', 'Salt'], zecimal: '.'
    } : {
        toate: 'Toate', sectiuni: 'Secțiuni', detalii: ' – detalii', scoate: 'Scoate un ', adauga: 'Adaugă ', inLista: ' în listă',
        inclus: ' · inclus · ', lista: 'Lista mea · ', produs: ' produs', produse: ' produse',
        alergeni: ALERGENI_IMPLICIT,
        nutri: ['Energie', 'Grăsimi', 'din care saturate', 'Glucide', 'din care zaharuri', 'Fibre', 'Proteine', 'Sare'], zecimal: ','
    };
    // ---- etichete pe poză (Picant / Vegetarian / Vegan) ----
    // Se citesc din începutul descrierii în română („Picant · …”, „Vegetarian · Picant · …”),
    // ÎNAINTE de traducere, ca să apară la fel și pe paginile în engleză.
    var ETICHETE = {
        'Picant':     { cls: 'picant', icon: '🌶', ro: 'Picant',     en: 'Spicy' },
        'Vegetarian': { cls: 'veg',    icon: '🌱', ro: 'Vegetarian', en: 'Vegetarian' },
        'Vegan':      { cls: 'veg',    icon: '🌱', ro: 'Vegan',      en: 'Vegan' }
    };
    Object.keys(CATEGORII).forEach(function (k) {
        CATEGORII[k].produse.forEach(function (p) {
            p.etichete = [];
            var parti = (p.descriere || '').split(' · ');
            for (var i = 0; i < parti.length - 1 && ETICHETE[parti[i]]; i++) p.etichete.push(ETICHETE[parti[i]]);
        });
    });

    // pe paginile în engleză, textele produselor se înlocuiesc cu cele din js/meniu-en.js (prețurile rămân aceleași)
    if (EN && window.MENIU_EN) traduce(window.MENIU_EN);

    // etichete oprite: le scoatem și din începutul textului („Picant · carne…” → „Carne…”)
    if (!ARATA_ETICHETE) Object.keys(CATEGORII).forEach(function (k) {
        CATEGORII[k].produse.forEach(function (p) {
            p.etichete = [];
            ['descriere', 'ingrediente'].forEach(function (c) {
                if (!p[c]) return;
                var t = p[c].replace(/^(?:(?:Picant|Spicy|Vegetarian|Vegan) · )+/, '');
                if (t !== p[c]) p[c] = t.charAt(0).toUpperCase() + t.slice(1);
            });
        });
    });
    function traduce(M) {
        Object.keys(CATEGORII).forEach(function (k) {
            var c = CATEGORII[k];
            c.nume = M.categorii[k] || c.nume;
            c.pagina = c.pagina.replace('.html', '-en.html');
            if (M.alergeniCategorie[k]) c.alergeni = M.alergeniCategorie[k];
            if (c.inclus) c.inclus = M.inclus[k] || c.inclus;
            c.produse.forEach(function (p) {
                var o = M.produse[p.id] || {};
                var ingrLaFel = p.ingrediente === p.descriere;
                if (o.n) p.nume = o.n;
                if (o.d != null) p.descriere = o.d;
                if (o.i != null) p.ingrediente = o.i; else if (ingrLaFel) p.ingrediente = p.descriere;
                if (p.grup) p.grup = M.grupuri[p.grup] || p.grup;
                if (p.sectiune) p.sectiune = M.grupuri[p.sectiune] || p.sectiune;
                if (p.alergeni) p.alergeni = p.alergeni.split(/,\s*/).map(function (a) { return M.alergeni[a] || a; }).join(', ');
                if (p.aditivi) p.aditivi = p.aditivi.replace(/([^,:]+?):/g, function (m, e) { var t = e.trim(); return e.replace(t, M.aditivi[t] || t) + ':'; });
                if (p.gramaj) p.gramaj = p.gramaj.replace(' buc.', ' pc');
                if (p.nutri) Object.keys(p.nutri).forEach(function (x) { p.nutri[x] = p.nutri[x].replace(/(\d),(\d)/g, '$1.$2'); });
            });
        });
    }

    // ---- căutare (pe paginile Meniu, Băuturi, Mâncare: <div id="md-cauta" data-in="...">) ----
    // Caută în nume, descriere și numele meniului (nu în rețeta completă), fără să conteze diacriticele.
    // Fiecare rezultat are „+” (direct în „Lista mea”) și se deschide cu detaliile pe loc, fără altă pagină.
    // data-in = începutul codurilor de meniu în care se caută întâi (ex. "bauturi-"); gol = tot meniul.
    var cautare = document.getElementById('md-cauta');
    // cuvinte căutate des care pe meniu apar altfel scrise
    var SINONIME = { apa: ['apa', 'aqua', 'water'], water: ['water', 'aqua'], ceai: ['ceai', 'tea'], tea: ['tea', 'ceai'],
                     cafea: ['cafea', 'coffee', 'espresso'], coffee: ['coffee', 'cafea', 'espresso'],
                     cartofi: ['cartofi', 'fries'], fries: ['fries', 'cartofi'], suc: ['suc', 'juice', 'cola', 'pepsi'],
                     pui: ['pui', 'chicken'], limonada: ['limonad', 'lemonade'], vin: ['vin', 'wine'], rosu: ['rosu', 'rosii', 'red'], vita: ['vita', 'beef', 'angus'], peste: ['peste', 'fish', 'somon', 'salmon', 'dorada'] };
    function fara(s) { return ' ' + String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
    var grid = document.getElementById('md-grid');
    if (!grid && !cautare) return;
    // pagină doar cu căutare (Meniu, Băuturi, Mâncare): fără produse proprii, dar cu „Lista mea” și detalii
    var catCurenta = grid ? CATEGORII[grid.getAttribute('data-categorie')] : { produse: [] };
    if (!catCurenta) return;

    // toate produsele, din toate categoriile (pentru lista comună)
    var dupaId = {}, ordine = [];
    Object.keys(CATEGORII).forEach(function (k) {
        CATEGORII[k].produse.forEach(function (p) {
            p.cat = k;
            dupaId[p.id] = p;
            ordine.push(p.id);
            // la meniurile scrise (băuturi), detaliile nu au poză – contează și când produsul e deschis din căutare
            if (p.randScris == null) p.randScris = CATEGORII[k].afisare === 'scris';
        });
    });

    // ---- formatare bani ----
    function lei(bani) {
        var s = (bani / 100).toFixed(2).replace('.', T.zecimal);
        return s.replace(/[.,]00$/, '') + ' lei';
    }
    function eur(centi) { return '~ ' + (centi / 100).toFixed(2).replace('.', T.zecimal) + ' €'; }
    function poza(p) { return CATEGORII[p.cat].poze + p.id + '.jpg'; }
    // dacă poza produsului nu există (încă), se pune imaginea de rezervă
    var FARA_POZA = 'img/menu/fara-poza.jpg';
    function punePoza(img, p) {
        img.onerror = function () { img.onerror = null; img.src = FARA_POZA; };
        img.src = poza(p);
    }

    // ---- lista (comună, salvată pe telefon câteva ore) ----
    var lista = {};
    // Dacă telefonul nu lasă salvarea (cookie-uri blocate, memorie plină), lista rămâne doar pe pagina deschisă
    // și nu mai e recitită din memorie – altfel s-ar goli la fiecare apăsare și totalul ar ieși greșit.
    var memorieOk = true;
    function citesteLista() {
        if (!memorieOk) return;
        var text;
        try { text = localStorage.getItem(CHEIE); } catch (e) { memorieOk = false; return; }
        var noua = {};
        try {
            var salvat = JSON.parse(text || 'null');
            if (salvat && salvat.t && (Date.now() - salvat.t) < VALABIL_ORE * 3600 * 1000 && salvat.lista) {
                Object.keys(salvat.lista).forEach(function (id) {
                    var n = parseInt(salvat.lista[id], 10);
                    if (dupaId[id] && n > 0 && n < 100) noua[id] = n;
                });
            }
        } catch (e) {}
        lista = noua;
    }
    function salveaza() {
        try { localStorage.setItem(CHEIE, JSON.stringify({ t: Date.now(), lista: lista })); } catch (e) { memorieOk = false; }
    }
    function schimba(id, delta) {
        citesteLista(); // ia ultima variantă (dacă s-a schimbat din altă pagină)
        var n = (lista[id] || 0) + delta;
        if (n <= 0) delete lista[id]; else lista[id] = Math.min(n, 99);
        salveaza();
        actualizeaza();
    }

    function el(tag, cls, text) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text != null) e.textContent = text;
        return e;
    }

    // ---- casetele categoriei ----
    var controale = {}, controaleCautare = {};
    // dacă produsele au grupe (băuturi, mâncare): bară cu secțiuni lipită sus + filtru pe secțiune.
    // Secțiunea = butonul de sus (la mâncare e chiar grupa). Dacă o secțiune are mai multe grupe
    // (la băuturi: „Vin” → Vinuri albe, roze…), fiecare grupă primește propria bandă cu titlu.
    var nav = null, grupaActiva = null;
    // butonul de sus al produsului: la meniurile de băuturi = tipul (Vinuri albe…), altfel secțiunea
    function sectiunea(p) { return catCurenta.butoaneDupaTip ? p.grup : (p.sectiune || p.grup); }
    var grupeInSectiune = {};
    catCurenta.produse.forEach(function (p) {
        if (!p.grup) return;
        var s = sectiunea(p);
        grupeInSectiune[s] = grupeInSectiune[s] || {};
        grupeInSectiune[s][p.grup] = true;
    });
    function areSubgrupe(s) { return Object.keys(grupeInSectiune[s] || {}).length > 1; }
    // bara cu butoane doar dacă sunt cel puțin 2 secțiuni (la Bere, de exemplu, nu)
    if (Object.keys(grupeInSectiune).length > 1) {
        nav = el('nav', 'md-chips');
        nav.setAttribute('aria-label', T.sectiuni);
        grid.parentNode.insertBefore(nav, grid);
    }
    function adaugaChip(text, grupa) {
        var chip = el('button', grupa === grupaActiva ? 'activ' : null, text);
        chip.type = 'button';
        chip.addEventListener('click', function () { arataGrupa(grupa, chip, true); });
        nav.appendChild(chip);
        return chip;
    }
    function arataGrupa(grupa, chip, deruleaza) {
        grupaActiva = grupa;
        [].forEach.call(grid.children, function (e) {
            e.classList.toggle('md-ascuns', grupa !== null && e.getAttribute('data-s') !== grupa);
        });
        [].forEach.call(nav.children, function (c) { c.classList.toggle('activ', c === chip); });
        if (!deruleaza) return;
        nav.scrollLeft = chip.offsetLeft - (nav.clientWidth - chip.offsetWidth) / 2;
        if (nav.getBoundingClientRect().top < 100) {
            window.scrollTo(0, window.pageYOffset + grid.getBoundingClientRect().top - 90 - nav.offsetHeight - 12);
        }
    }

    function etichete(p) { return p.etichete.map(function (e) { return EN ? e.en : e.ro; }); }
    function eticheta(p) {
        var t = etichete(p);
        return p.nume + (t.length ? ', ' + t.join(', ') : '') + T.detalii;
    }
    // butoanele − cantitate + (la fel pe casetă și pe rând)
    function butoaneLista(p, registru) {
        var add = el('div', 'md-add');
        var minus = el('button', 'md-minus', '−');
        minus.type = 'button';
        minus.setAttribute('aria-label', T.scoate + p.nume);
        var qty = el('span', 'md-qty', '0');
        var plus = el('button', 'md-plus', '+');
        plus.type = 'button';
        plus.setAttribute('aria-label', T.adauga + p.nume + T.inLista);
        minus.addEventListener('click', function () { schimba(p.id, -1); });
        plus.addEventListener('click', function () { schimba(p.id, 1); });
        add.appendChild(minus); add.appendChild(qty); add.appendChild(plus);
        (registru || controale)[p.id] = { add: add, qty: qty };
        return add;
    }

    // caseta cu poză
    function caseta(p) {
        var card = el('article', 'md-card');
        var open = el('button', 'md-open');
        open.type = 'button';
        open.setAttribute('aria-label', eticheta(p));
        var img = el('img');
        punePoza(img, p);
        img.alt = p.nume;
        img.loading = 'lazy';
        img.width = 800; img.height = 600;
        var body = el('div', 'md-body');
        body.appendChild(el('h2', 'md-name', p.nume));
        var meta = el('div', 'md-meta');
        meta.appendChild(document.createTextNode(p.gramaj + ' · '));
        meta.appendChild(el('b', null, lei(p.lei)));
        meta.appendChild(el('div', 'md-eur', eur(p.eur)));
        body.appendChild(meta);
        body.appendChild(el('p', 'md-desc', p.descriere));
        open.appendChild(img);
        open.appendChild(body);
        open.addEventListener('click', function () { deschideDetalii(p.id); });

        card.appendChild(open);
        var t = etichete(p);
        if (t.length) {
            // doar vizual: cititorul de ecran le aude deja din eticheta butonului de mai sus
            var tags = el('div', 'md-tags');
            tags.setAttribute('aria-hidden', 'true');
            p.etichete.forEach(function (e, j) {
                tags.appendChild(el('span', 'md-tag md-tag-' + e.cls, e.icon + ' ' + t[j]));
            });
            card.appendChild(tags);
        }
        card.appendChild(butoaneLista(p));
        return card;
    }

    // rândul scris (băuturi fără poză): nume, cantitate · descriere, preț, + / −
    function rand(p) {
        var row = el('div', 'md-line');
        var open = el('button', 'md-line-open');
        open.type = 'button';
        open.setAttribute('aria-label', eticheta(p));
        var nume = el('span', 'md-line-name', p.nume);
        var t = etichete(p);
        p.etichete.forEach(function (e, j) {
            var tag = el('span', 'md-tag md-tag-' + e.cls, e.icon + ' ' + t[j]);
            tag.setAttribute('aria-hidden', 'true');
            nume.appendChild(tag);
        });
        open.appendChild(nume);
        open.appendChild(el('span', 'md-line-sub', p.gramaj + (p.descriere ? ' · ' + p.descriere : '')));
        open.addEventListener('click', function () { deschideDetalii(p.id); });
        var pret = el('div', 'md-line-price', lei(p.lei));
        pret.appendChild(el('small', null, eur(p.eur)));
        row.appendChild(open);
        row.appendChild(pret);
        row.appendChild(butoaneLista(p));
        return row;
    }

    // Desenează toate produsele. afisare: 'scris' = toate rânduri, 'mixt' = casete doar cu poză, altfel casete.
    // arePoza = { id: true/false } (doar la 'mixt'; null = încă nu știm).
    // În fiecare grupă: întâi casetele cu poză, apoi rândurile scrise.
    var afisare = catCurenta.afisare;
    function deseneaza(arePoza) {
        grid.textContent = '';
        controale = {};
        var chipActiv = null;
        if (nav) {
            nav.textContent = '';
            chipActiv = adaugaChip(T.toate, null);   // la deschidere se vede „Toate”
        }
        var sectCur = null, titluCur = null, linii = null;
        catCurenta.produse.forEach(function (p) {
            var s = sectiunea(p);
            if (nav && s !== sectCur) {
                sectCur = s;
                titluCur = null;
                var c = adaugaChip(s, s);
                if (s === grupaActiva) chipActiv = c;
            }
            // banda cu titlul: una pe grupă (la „Vin”: Vinuri albe, Vinuri roze…), toate la fel ca „Cafea & Ceai”
            var titlu = areSubgrupe(s) ? p.grup : s;
            if (nav && titlu !== titluCur) {
                titluCur = titlu;
                linii = null;
                var h = el('h2', 'md-group', titlu);
                h.setAttribute('data-s', s);
                grid.appendChild(h);
            }
            p.randScris = afisare === 'scris' || (afisare === 'mixt' && !(arePoza && arePoza[p.id]));
            if (p.randScris) {
                if (!linii) {
                    linii = el('div', 'md-lines');
                    if (nav) linii.setAttribute('data-s', s);
                    grid.appendChild(linii);
                }
                linii.appendChild(rand(p));
            } else {
                var card = caseta(p);
                if (nav) card.setAttribute('data-s', s);
                if (linii) grid.insertBefore(card, linii); else grid.appendChild(card);
            }
        });
        if (nav && chipActiv) arataGrupa(grupaActiva, chipActiv, false);
    }

    // Verifică ce poze există, fără să le descarce (cerere HEAD pe server; local, pe file://, încearcă imaginea).
    // Ce nu răspunde în 1,5 secunde rămâne rând scris.
    function verificaPoze(produse, gata) {
        var rez = {}, ramase = produse.length, terminat = false;
        function fin() { if (!terminat) { terminat = true; gata(rez); } }
        if (!ramase) return fin();
        setTimeout(fin, 1500);
        var http = /^https?:$/.test(location.protocol) && window.fetch;
        produse.forEach(function (p) {
            function rasp(ok) { rez[p.id] = ok; if (--ramase === 0) fin(); }
            if (http) {
                fetch(poza(p), { method: 'HEAD' }).then(function (r) { rasp(r.ok); }, function () { rasp(false); });
            } else {
                var im = new Image();
                im.onload = function () { rasp(true); };
                im.onerror = function () { rasp(false); };
                im.src = poza(p);
            }
        });
    }

    if (grid) deseneaza(null);
    if (grid && afisare === 'mixt') {
        // până aflăm ce poze există, grila stă ascunsă (altfel ar sări din rânduri în casete)
        grid.classList.add('md-asteapta');
        verificaPoze(catCurenta.produse, function (arePoza) {
            deseneaza(arePoza);
            actualizeaza();
            grid.classList.remove('md-asteapta');
        });
    }

    // ---- panouri ----
    var backdrop = document.getElementById('md-backdrop');
    var detail = document.getElementById('md-detail');
    var listPanel = document.getElementById('md-list');
    var deschis = null, focusInapoi = null, produsDetaliu = null;
    // Butonul „înapoi” al telefonului: când se deschide o fereastră, adăugăm un pas în istoric,
    // ca „înapoi” să închidă fereastra în loc să plece de pe pagină.
    var inIstoric = false;

    function deschide(panel) {
        focusInapoi = document.activeElement;
        if (deschis) deschis.classList.remove('show');
        deschis = panel;
        panel.classList.add('show');
        backdrop.classList.add('show');
        document.body.style.overflow = 'hidden';
        panel.scrollTop = 0;
        var c = panel.querySelector('.md-close');
        if (c) c.focus();
        if (!inIstoric) {
            // ținem minte ce fereastră e deschisă, ca după refresh să se redeschidă aceeași
            var st = panel === detail ? { mdPanou: 'detalii', id: produsDetaliu } : { mdPanou: 'lista' };
            try { history.pushState(st, ''); inIstoric = true; } catch (e) {}
        }
    }
    function inchide() {
        if (!deschis) return;
        deschis.classList.remove('show');
        backdrop.classList.remove('show');
        document.body.style.overflow = '';
        deschis = null;
        if (focusInapoi && focusInapoi.focus) focusInapoi.focus();
        // închisă cu ×, fundal, Esc sau „Adaugă în listă”: scoatem și pasul pus în istoric
        if (inIstoric) { inIstoric = false; history.back(); }
    }
    // închisă cu „înapoi”: pasul din istoric a fost deja scos de browser
    window.addEventListener('popstate', function (e) {
        if (inIstoric) { inIstoric = false; inchide(); return; }
        restaureaza(e.state); // „înainte” (swipe din dreapta pe iPhone) pe un pas cu fereastră: o redeschidem
    });
    // Pe un pas din istoric care avea o fereastră deschisă (după refresh sau „înainte”): redeschide aceeași fereastră.
    // Dacă nu se mai poate (produs scos din meniu, listă goală), sărim peste pasul ăsta, ca să nu rămână o apăsare „moartă”.
    function restaureaza(st) {
        if (!st || !st.mdPanou) return;
        if (st.mdPanou === 'detalii' && dupaId[st.id]) {
            inIstoric = true;
            deschideDetalii(st.id);
            return;
        }
        if (st.mdPanou === 'lista') {
            citesteLista();
            if (totaluri().buc > 0) {
                inIstoric = true;
                deseneazaLista();
                deschide(listPanel);
                return;
            }
        }
        history.back();
    }
    backdrop.addEventListener('click', inchide);
    Array.prototype.forEach.call(document.querySelectorAll('[data-close]'), function (b) { b.addEventListener('click', inchide); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') inchide(); });

    var NUTRI = [
        [T.nutri[0], 'kcal'], [T.nutri[1], 'grasimi'], [T.nutri[2], 'saturate', true],
        [T.nutri[3], 'glucide'], [T.nutri[4], 'zaharuri', true],
        [T.nutri[5], 'fibre'], [T.nutri[6], 'proteine'], [T.nutri[7], 'sare']
    ];
    function deschideDetalii(id) {
        var p = dupaId[id];
        produsDetaliu = id;
        document.getElementById('md-detail-title').textContent = p.nume;
        var img = document.getElementById('md-detail-img');
        if (p.randScris) {
            // băutură afișată ca rând scris: fereastra de detalii e tot doar scrisă, fără poză
            // (și la cele care au poză în img/menu/bauturi/)
            img.onload = img.onerror = null;
            img.style.display = 'none';
            img.removeAttribute('src');
        } else {
            img.onload = null;
            img.style.display = '';
            punePoza(img, p);
        }
        img.alt = p.nume;
        document.getElementById('md-detail-meta').textContent = p.gramaj + ' · ' + lei(p.lei) + '  ' + eur(p.eur);
        document.getElementById('md-detail-ingr').textContent = p.ingrediente;
        var ingrWrap = document.getElementById('md-detail-ingr-wrap');
        if (ingrWrap) ingrWrap.style.display = p.ingrediente ? '' : 'none';
        document.getElementById('md-detail-alerg').textContent = p.alergeni || CATEGORII[p.cat].alergeni || T.alergeni;
        var nutriWrap = document.getElementById('md-detail-nutri-wrap');
        if (nutriWrap) nutriWrap.style.display = CATEGORII[p.cat].faraNutri ? 'none' : '';
        var adWrap = document.getElementById('md-detail-aditivi-wrap');
        if (adWrap) {
            adWrap.style.display = p.aditivi ? '' : 'none';
            document.getElementById('md-detail-aditivi').textContent = p.aditivi || '';
        }
        var tb = document.getElementById('md-detail-nutri');
        var none = document.getElementById('md-detail-nutri-none');
        tb.textContent = '';
        if (p.nutri) {
            NUTRI.forEach(function (r) {
                var tr = el('tr', r[2] ? 'sub' : null);
                tr.appendChild(el('td', null, r[0]));
                tr.appendChild(el('td', null, p.nutri[r[1]]));
                tb.appendChild(tr);
            });
        }
        tb.parentNode.style.display = p.nutri ? '' : 'none';
        if (none) none.style.display = p.nutri ? 'none' : '';
        deschide(detail);
    }
    document.getElementById('md-detail-add').addEventListener('click', function () {
        if (produsDetaliu) schimba(produsDetaliu, 1);
        inchide();
    });

    // ---- lista mea ----
    var bar = document.getElementById('md-bar');
    bar.addEventListener('click', function () { citesteLista(); deseneazaLista(); deschide(listPanel); });
    document.getElementById('md-clear').addEventListener('click', function () {
        lista = {};
        salveaza();
        actualizeaza();
        inchide();
    });

    function totaluri() {
        var buc = 0, tLei = 0, tEur = 0;
        Object.keys(lista).forEach(function (id) {
            var n = lista[id], p = dupaId[id];
            buc += n; tLei += n * p.lei; tEur += n * p.eur;
        });
        return { buc: buc, lei: tLei, eur: tEur };
    }

    function deseneazaLista() {
        var rows = document.getElementById('md-list-rows');
        rows.textContent = '';
        var catAfisata = null;
        ordine.forEach(function (id) {
            var n = lista[id];
            if (!n) return;
            var p = dupaId[id];
            if (p.cat !== catAfisata) {
                catAfisata = p.cat;
                var cat = CATEGORII[p.cat];
                var h = el('div', 'md-row-cat');
                if (cat === catCurenta) {
                    h.textContent = cat.nume;
                } else {
                    var a = el('a', null, cat.nume);
                    a.href = cat.pagina;
                    // link spre altă categorie cu fereastra deschisă: înlocuim pasul ferestrei din istoric cu pagina nouă,
                    // ca „înapoi” de acolo să ducă direct la produsele de aici, dintr-o singură apăsare
                    a.addEventListener('click', function (e) {
                        if (!inIstoric) return;
                        e.preventDefault();
                        inIstoric = false;
                        inchide();
                        location.replace(this.href);
                    });
                    h.appendChild(a);
                }
                rows.appendChild(h);
            }
            var row = el('div', 'md-row');
            var info = el('div');
            info.appendChild(el('div', 'md-row-name', p.nume));
            info.appendChild(el('div', 'md-row-price', (p.grup ? p.grup + ' · ' : '') + n + ' × ' + lei(p.lei) + ' = ' + lei(n * p.lei)));
            var inclus = p.inclus || CATEGORII[p.cat].inclus;
            if (inclus) info.appendChild(el('div', 'md-row-inclus', '+ ' + n + ' × ' + inclus + T.inclus + lei(0)));
            var step = el('div', 'md-step');
            var m = el('button', null, '−'); m.type = 'button'; m.setAttribute('aria-label', T.scoate + p.nume);
            var q = el('span', null, String(n));
            var a2 = el('button', null, '+'); a2.type = 'button'; a2.setAttribute('aria-label', T.adauga + p.nume);
            m.addEventListener('click', function () { schimba(id, -1); });
            a2.addEventListener('click', function () { schimba(id, 1); });
            step.appendChild(m); step.appendChild(q); step.appendChild(a2);
            row.appendChild(info); row.appendChild(step);
            rows.appendChild(row);
        });
        var t = totaluri();
        document.getElementById('md-list-total').textContent = lei(t.lei);
        document.getElementById('md-list-eur').textContent = eur(t.eur);
    }

    function actualizeaza() {
        [controale, controaleCautare].forEach(function (reg) {
            Object.keys(reg).forEach(function (id) {
                var n = lista[id] || 0, c = reg[id];
                c.qty.textContent = String(n);
                c.add.classList.toggle('has-qty', n > 0);
            });
        });
        var t = totaluri();
        var areLista = t.buc > 0;
        bar.classList.toggle('show', areLista);
        document.body.classList.toggle('md-has-list', areLista);
        document.getElementById('md-bar-count').textContent = T.lista + t.buc + (t.buc === 1 ? T.produs : T.produse);
        document.getElementById('md-bar-total').textContent = lei(t.lei);
        if (deschis === listPanel) {
            if (areLista) deseneazaLista(); else inchide();
        }
    }

    citesteLista();
    actualizeaza();
    restaureaza(history.state); // după refresh cu o fereastră deschisă

    // venit din căutare (…html#p-<cod>): deschidem direct detaliile produsului
    var dinCautare = /^#p-(.+)$/.exec(location.hash);
    if (grid && dinCautare && !(history.state && history.state.mdPanou)) {
        var idCautat = decodeURIComponent(dinCautare[1]);
        if (dupaId[idCautat] && dupaId[idCautat].cat === grid.getAttribute('data-categorie')) {
            try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
            deschideDetalii(idCautat);
        }
    }

    if (cautare) initCautare(cautare);
    function initCautare(box) {
        var prefixe = (box.getAttribute('data-in') || '').split(',').filter(Boolean);
        function inZona(k) { return !prefixe.length || prefixe.some(function (x) { return k.indexOf(x) === 0; }); }
        var toate = [];
        Object.keys(CATEGORII).forEach(function (k) {
            var c = CATEGORII[k];
            c.produse.forEach(function (p) {
                toate.push({ p: p, c: c, zona: inZona(k), nume: fara(p.nume), grupa: fara((p.grup || '') + ' ' + c.nume), desc: fara(p.descriere) });
            });
        });
        var input = el('input', 'md-cauta-input');
        input.type = 'search';
        input.placeholder = box.getAttribute('data-placeholder') || (EN ? 'Search the menu…' : 'Caută în meniu…');
        input.setAttribute('aria-label', input.placeholder.replace('…', ''));
        input.setAttribute('autocomplete', 'off');
        input.setAttribute('enterkeyhint', 'search');
        var info = el('p', 'md-cauta-info');
        info.setAttribute('aria-live', 'polite');
        var rez = el('div', 'md-cauta-rez');
        box.appendChild(input); box.appendChild(info); box.appendChild(rez);
        // „Gata”/Enter pe tastatură: ascunde tastatura, ca să se vadă rezultatele
        input.addEventListener('keydown', function (e) { if (e.key === 'Enter') input.blur(); });
        input.addEventListener('input', function () {
            var q = fara(input.value).trim();   // fără spațiul de la început
            rez.textContent = ''; info.textContent = '';
            controaleCautare = {};
            box.classList.toggle('activ', q.length >= 2);
            if (q.length < 2) return;
            var cuvinte = q.split(/\s+/);
            function are(text, w) { return (SINONIME[w] || [w]).some(function (v) { return text.indexOf(' ' + v) !== -1; }); }   // doar la început de cuvânt
            function toate_in(text) { return cuvinte.every(function (w) { return are(text, w); }); }
            // întâi cele cu cuvântul în nume, apoi cele din meniul/grupa cu acel nume, apoi cele care îl au în descriere
            function cauta(lista) {
                return lista.map(function (x, i) {
                    var s = x.nume.indexOf(' ' + q) === 0 ? 0 : toate_in(x.nume) ? 1 : toate_in(x.nume + x.grupa) ? 2
                          : toate_in(x.nume + x.grupa + x.desc) ? 3 : -1;
                    return { x: x, s: s, i: i };
                }).filter(function (g) { return g.s >= 0; })
                  .sort(function (a, b) { return a.s - b.s || a.i - b.i; });
            }
            var gasite = cauta(toate.filter(function (x) { return x.zona; })), dinRest = false;
            if (!gasite.length && prefixe.length) { gasite = cauta(toate); dinRest = gasite.length > 0; }
            var nr = gasite.length;
            info.textContent = !nr ? (EN ? 'Nothing found. Try another word.' : 'N-am găsit nimic. Încearcă alt cuvânt.')
                : (dinRest ? (EN ? 'Not on this page – found elsewhere on the menu: ' : 'Nu e pe pagina asta – am găsit în restul meniului: ') : '')
                  + nr + (EN ? (nr === 1 ? ' result' : ' results') : (nr === 1 ? ' rezultat' : ' rezultate'));
            var linii = el('div', 'md-lines');
            gasite.slice(0, 40).forEach(function (g) {
                var p = g.x.p, c = g.x.c;
                var row = el('div', 'md-line');
                var open = el('button', 'md-line-open');
                open.type = 'button';
                open.setAttribute('aria-label', eticheta(p));
                open.appendChild(el('span', 'md-line-name', p.nume));
                var sub = c.nume + (p.grup && p.grup !== c.nume ? ' · ' + p.grup : '') + (p.gramaj ? ' · ' + p.gramaj : '');
                open.appendChild(el('span', 'md-line-sub', sub));
                open.addEventListener('click', function () { deschideDetalii(p.id); });
                var pret = el('div', 'md-line-price', lei(p.lei));
                pret.appendChild(el('small', null, eur(p.eur)));
                row.appendChild(open);
                row.appendChild(pret);
                row.appendChild(butoaneLista(p, controaleCautare));
                linii.appendChild(row);
            });
            if (nr) rez.appendChild(linii);
            actualizeaza();
        });
    }

    // Când revii pe pagină cu butonul „înapoi”, browserul poate arăta pagina veche din memorie.
    // Recitim lista ca să apară și ce ai adăugat în altă categorie.
    window.addEventListener('pageshow', function (e) {
        if (e.persisted) { citesteLista(); actualizeaza(); }
    });
    window.addEventListener('storage', function (e) {
        if (e.key === CHEIE) { citesteLista(); actualizeaza(); }
    });
})();
