/*
 * Paginile de categorie din meniu (mic-dejun.html, desert.html, burgeri.html, bauturi.html)
 * - desenează casetele categoriei din data-categorie="..." de pe #md-grid
 * - „Lista mea” comună pentru toate categoriile, salvată pe telefon câteva ore
 *   (rămâne când dai înapoi la pagina de meniu și intri în altă categorie)
 *
 * Prețurile sunt în bani (4300 = 43 lei) și cenți (819 = 8,19 €).
 */
(function () {
    // Băuturile sunt scrise mai scurt: [id, nume, cantitate, preț în lei, descriere].
    // Euro se calculează singur la cursul de mai jos. Poza: img/restaurant/bauturi/<id>.jpg
    var CURS_EUR = 5.25;
    function grupuri(lista) {
        var produse = [];
        lista.forEach(function (g) {
            g[1].forEach(function (r) {
                produse.push({ id: r[0], nume: r[1], gramaj: r[2], lei: r[3] * 100, eur: Math.round(r[3] * 100 / CURS_EUR),
                               descriere: r[4] || '', ingrediente: r[4] || '', grup: g[0] });
            });
        });
        return produse;
    }

    var CATEGORII = {
        'mic-dejun': {
            nume: 'Mic dejun',
            pagina: 'mic-dejun.html',
            poze: 'img/restaurant/mic-dejun/',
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
            poze: 'img/restaurant/desert/',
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
            poze: 'img/restaurant/burgeri/',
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
            poze: 'img/restaurant/bauturi/',
            alergeni: 'Pentru informații despre alergeni (de exemplu lapte sau sulfiți), vă rugăm să vă adresați personalului.',
            faraNutri: true,
            produse: grupuri([
                ['Coffee & Tea', [
                    ['espresso', 'Espresso', '30 ml', 13],
                    ['espresso-lungo', 'Espresso Lungo', '60 ml', 14],
                    ['espresso-doppio', 'Espresso Doppio', '60 ml', 16],
                    ['espresso-macchiato', 'Espresso Macchiato', '50 ml', 15],
                    ['cappuccino', 'Cappuccino', '250 ml', 18],
                    ['cafe-latte', 'Cafe Latte', '200 ml', 20],
                    ['hot-chocolate', 'Hot Chocolate', '200 ml', 21, 'La alegere: neagră, cu lapte sau albă'],
                    ['tea', 'Tea', '200 ml', 21, 'La alegere: Herbal Chai, Jasmin, Wild Berry, Lemon Mint, Red Orange']
                ]],
                ['Coffee Delights', [
                    ['coffee-mojito', 'Coffee Mojito (rece)', '200 ml', 25, 'Espresso, miere, mentă, frișcă, lapte'],
                    ['caramel-punch', 'Caramel Punch (rece)', '200 ml', 24, 'Espresso, Nutella, sirop de caramel sărat, lapte, frișcă'],
                    ['irish-coffee', 'Irish Coffee (cald)', '200 ml', 26, 'Irish whiskey, zahăr brun, cafea, frișcă'],
                    ['french-delight', 'French Delight (cald)', '200 ml', 26, 'Cointreau, espresso, ciocolată neagră'],
                    ['coffee-frappe', 'Coffee Frappe (rece)', '200 ml', 26, 'Espresso, înghețată de vanilie, lapte, gheață, frișcă']
                ]],
                ['Soft Drinks', [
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
                ['Fresh & Lemonade', [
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
                ['Non-Alcoholic Cocktails', [
                    ['blueberry-mojito', 'Blueberry Mojito', '200 ml', 25, 'Mentă, suc de lime, sirop de zahăr, afine proaspete și sirop, apă minerală'],
                    ['hawaiian-ginger-cooler', 'Hawaiian Ginger Cooler', '200 ml', 25, 'Zahăr, piure de mango 100%, mentă, lămâie, apă plată'],
                    ['sangrines', 'Sangrines', '200 ml', 25, 'Lime, portocală, suc de rodii'],
                    ['strawberry-coco-mojito', 'Strawberry Coco Mojito', '200 ml', 25, 'Sirop de căpșuni, lime, mentă, lapte de cocos'],
                    ['green-apple', 'Green Apple', '200 ml', 25, 'Zahăr, lime, suc de mere, Blue Curaçao']
                ]],
                ['Junior’s Flavour', [
                    ['snickers-milkshake', 'Snickers Milkshake', '300 ml', 26, 'Snickers, lapte, frișcă, vanilie'],
                    ['bounty-milkshake', 'Bounty Milkshake', '300 ml', 26, 'Bounty, lapte, frișcă'],
                    ['strawberry-milkshake', 'Strawberry Milkshake', '300 ml', 26, 'Piure de căpșuni, lapte, frișcă'],
                    ['oreo-milkshake', 'Oreo Milkshake', '300 ml', 26, 'Oreo, lapte, frișcă']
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
                ['Champagne / Prosecco / Sparkling', [
                    ['la-marca-prosecco', 'La Marca – Conegliano Valdobbiadene DOCG', '750 ml', 130, 'Glera · 11% vol.'],
                    ['martini-rose', 'Martini Rosé', '750 ml', 170],
                    ['moet-chandon-brut', 'Moët & Chandon Brut', '750 ml', 420],
                    ['laurent-perrier-brut', 'Laurent-Perrier Brut', '750 ml', 430],
                    ['la-marca-prosecco-pahar', 'La Marca Prosecco (pahar)', '150 ml', 26, 'Glera · 11% vol.']
                ]],
                ['Vermouth & Bitter', [
                    ['martini-rosso', 'Martini Rosso', '40 ml', 20, '14% vol.'],
                    ['martini-bianco', 'Martini Bianco', '40 ml', 20, '14% vol.'],
                    ['campari', 'Campari', '40 ml', 20, '25% vol.'],
                    ['jagermeister', 'Jägermeister', '40 ml', 20, '35% vol.'],
                    ['aperol', 'Aperol', '40 ml', 20, '11% vol.'],
                    ['fernet-branca', 'Fernet-Branca', '40 ml', 20, '40% vol.'],
                    ['limoncello-bitter', 'Limoncello', '40 ml', 20, '20% vol.']
                ]],
                ['Cognac', [
                    ['remy-martin-vsop', 'Rémy Martin VSOP', '40 ml', 40, '40% vol.'],
                    ['remy-martin-xo', 'Rémy Martin XO', '40 ml', 90, '40% vol.'],
                    ['hennessy', 'Hennessy Fine Cognac', '40 ml', 43, '40% vol.']
                ]],
                ['Liquors', [
                    ['cointreau', 'Cointreau', '40 ml', 20, '40% vol.'],
                    ['amaretto-disaronno', 'Amaretto Disaronno', '40 ml', 20, '28% vol.'],
                    ['chambord', 'Chambord', '40 ml', 20, '16% vol.'],
                    ['limoncello', 'Limoncello', '40 ml', 20, '32% vol.'],
                    ['baileys', 'Baileys Irish Cream', '40 ml', 20, '17% vol.'],
                    ['passoa', 'Passoã', '40 ml', 20, '17% vol.'],
                    ['kahlua', 'Kahlúa', '40 ml', 20, '20% vol.']
                ]],
                ['Grain & Plants Spirits', [
                    ['finlandia', 'Finlandia', '40 ml', 20, '40% vol.'],
                    ['grey-goose', 'Grey Goose', '40 ml', 37, '40% vol.'],
                    ['bacardi-superior', 'Bacardi Superior', '40 ml', 20, '40% vol.'],
                    ['bacardi-oakheart', 'Bacardi Oakheart', '40 ml', 20, '40% vol.'],
                    ['beefeater', 'Beefeater', '40 ml', 25, '40% vol.'],
                    ['jose-cuervo-silver', 'Jose Cuervo Silver', '40 ml', 20, '40% vol.'],
                    ['jose-cuervo-gold', 'Jose Cuervo Gold', '40 ml', 20, '40% vol.']
                ]],
                ['Whisk(e)y', [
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
                ['Our Special', [
                    ['bloody-mary', 'Bloody Mary', '250 ml', 34, 'Vodka, suc de roșii, suc de lămâie, sare, piper, sos Worcestershire, Tabasco · 9% vol.'],
                    ['pink-rum', 'Pink Rum', '250 ml', 34, 'Rom alb, suc de merișoare, sifon, Angostura · 9% vol.'],
                    ['mojito', 'Mojito', '250 ml', 34, 'Rom alb, sirop de zahăr, suc de lime, sifon, frunze de mentă · 9% vol.'],
                    ['poker-face', 'Poker Face', '250 ml', 34, 'Tequila, Cointreau, suc de ananas · 9% vol.'],
                    ['guilty-pleasure', 'Guilty Pleasure', '250 ml', 34, 'Aperol, vodka citron, lichior Passoã, suc de lime, suc de mere · 9% vol.'],
                    ['mai-tai', 'Mai Tai', '250 ml', 34, 'Rom alb, rom negru, Amaretto, suc de lime · 9% vol.']
                ]],
                ['Short & Strong', [
                    ['colorado-bulldog', 'Colorado Bulldog', '100 ml', 30, 'Vodka, lichior de cafea, lapte, Pepsi Cola · 12% vol.'],
                    ['negroni', 'Negroni', '100 ml', 30, 'Gin, vermut dulce, Campari · 12% vol.'],
                    ['rusty-nail', 'Rusty Nail', '100 ml', 30, 'Scotch, Drambuie · 12% vol.']
                ]],
                ['Spritz & More', [
                    ['red-spritz', 'Red Spritz', '250 ml', 36, 'Martini Rosso, lămâie, zmeură, prosecco · 13% vol.'],
                    ['summer-spritz', 'Summer Spritz', '250 ml', 36, 'Limoncello, lămâie, mentă, prosecco · 13% vol.'],
                    ['gin-spritz', 'Gin Spritz', '250 ml', 36, 'Gin, lime, lavandă, prosecco · 13% vol.'],
                    ['aperol-spritz', 'Aperol Spritz', '250 ml', 36, 'Aperol, portocală, prosecco · 13% vol.'],
                    ['hugo', 'Hugo', '250 ml', 36, 'Lichior de soc, mentă, prosecco · 13% vol.']
                ]],
                ['World of Gin & Tonic', [
                    ['summer-gin', 'Summer Gin', '400 ml', 38, 'Gin, lichior de soc, fresh de lămâie, mentă, apă tonică · 12% vol.'],
                    ['mango-gin', 'Mango Gin', '400 ml', 38, 'Gin, piure de mango, apă tonică, piper roșu · 12% vol.'],
                    ['passion-gin', 'Passion Gin', '400 ml', 38, 'Gin, lichior de fructul pasiunii, fresh de lămâie, ginger beer · 12% vol.'],
                    ['quince-tonic', 'Quince Tonic', '400 ml', 38, 'Whitley Neill Quince Gin, portocală, apă tonică, lime, ghimbir · 12% vol.'],
                    ['british-choice', 'British Choice', '400 ml', 38, 'Whitley Neill Rhubarb & Ginger, apă tonică, lămâie, ghimbir · 12% vol.'],
                    ['pink-grapefruit-tonic', 'Pink Grapefruit Tonic', '400 ml', 38, 'Whitley Neill Pink Grapefruit, apă tonică, grapefruit, rozmarin · 12% vol.']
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
                ]]
            ])
        }
    };
    var ALERGENI_IMPLICIT = 'Conține alergeni – detalii la personal';
    var CHEIE = 'black-lista-mea';
    var VALABIL_ORE = 6;

    var grid = document.getElementById('md-grid');
    if (!grid) return;
    var catCurenta = CATEGORII[grid.getAttribute('data-categorie')];
    if (!catCurenta) return;

    // toate produsele, din toate categoriile (pentru lista comună)
    var dupaId = {}, ordine = [];
    Object.keys(CATEGORII).forEach(function (k) {
        CATEGORII[k].produse.forEach(function (p) {
            p.cat = k;
            dupaId[p.id] = p;
            ordine.push(p.id);
        });
    });

    // ---- formatare bani ----
    function lei(bani) {
        var s = (bani / 100).toFixed(2).replace('.', ',');
        return s.replace(/,00$/, '') + ' lei';
    }
    function eur(centi) { return '~ ' + (centi / 100).toFixed(2).replace('.', ',') + ' €'; }
    function poza(p) { return CATEGORII[p.cat].poze + p.id + '.jpg'; }
    // dacă poza produsului nu există (încă), se pune imaginea de rezervă
    var FARA_POZA = 'img/restaurant/fara-poza.jpg';
    function punePoza(img, p) {
        img.onerror = function () { img.onerror = null; img.src = FARA_POZA; };
        img.src = poza(p);
    }

    // ---- lista (comună, salvată pe telefon câteva ore) ----
    var lista = {};
    function citesteLista() {
        lista = {};
        try {
            var salvat = JSON.parse(localStorage.getItem(CHEIE) || 'null');
            if (salvat && salvat.t && (Date.now() - salvat.t) < VALABIL_ORE * 3600 * 1000 && salvat.lista) {
                Object.keys(salvat.lista).forEach(function (id) {
                    var n = parseInt(salvat.lista[id], 10);
                    if (dupaId[id] && n > 0 && n < 100) lista[id] = n;
                });
            }
        } catch (e) {}
    }
    function salveaza() {
        try { localStorage.setItem(CHEIE, JSON.stringify({ t: Date.now(), lista: lista })); } catch (e) {}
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
    var controale = {};
    // dacă produsele au grupe (ex. băuturi): butoane de sărit la grupă + titlu pe fiecare grupă
    var grupAfisat = null, nav = null;
    if (catCurenta.produse.some(function (p) { return p.grup; })) {
        nav = el('nav', 'md-chips');
        nav.setAttribute('aria-label', 'Secțiuni');
        grid.parentNode.insertBefore(nav, grid);
    }
    catCurenta.produse.forEach(function (p, i) {
        if (nav && p.grup !== grupAfisat) {
            grupAfisat = p.grup;
            var gid = 'grupa-' + i;
            var h = el('h2', 'md-group', p.grup);
            h.id = gid;
            grid.appendChild(h);
            var chip = el('a', null, p.grup);
            chip.href = '#' + gid;
            nav.appendChild(chip);
        }
        var card = el('article', 'md-card');
        var open = el('button', 'md-open');
        open.type = 'button';
        open.setAttribute('aria-label', p.nume + ' – detalii');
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

        var add = el('div', 'md-add');
        var minus = el('button', 'md-minus', '−');
        minus.type = 'button';
        minus.setAttribute('aria-label', 'Scoate un ' + p.nume);
        var qty = el('span', 'md-qty', '0');
        var plus = el('button', 'md-plus', '+');
        plus.type = 'button';
        plus.setAttribute('aria-label', 'Adaugă ' + p.nume + ' în listă');
        minus.addEventListener('click', function () { schimba(p.id, -1); });
        plus.addEventListener('click', function () { schimba(p.id, 1); });
        add.appendChild(minus); add.appendChild(qty); add.appendChild(plus);

        card.appendChild(open);
        card.appendChild(add);
        grid.appendChild(card);
        controale[p.id] = { add: add, qty: qty };
    });

    // ---- panouri ----
    var backdrop = document.getElementById('md-backdrop');
    var detail = document.getElementById('md-detail');
    var listPanel = document.getElementById('md-list');
    var deschis = null, focusInapoi = null, produsDetaliu = null;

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
    }
    function inchide() {
        if (!deschis) return;
        deschis.classList.remove('show');
        backdrop.classList.remove('show');
        document.body.style.overflow = '';
        deschis = null;
        if (focusInapoi && focusInapoi.focus) focusInapoi.focus();
    }
    backdrop.addEventListener('click', inchide);
    Array.prototype.forEach.call(document.querySelectorAll('[data-close]'), function (b) { b.addEventListener('click', inchide); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') inchide(); });

    var NUTRI = [
        ['Energie', 'kcal'], ['Grăsimi', 'grasimi'], ['din care saturate', 'saturate', true],
        ['Glucide', 'glucide'], ['din care zaharuri', 'zaharuri', true],
        ['Fibre', 'fibre'], ['Proteine', 'proteine'], ['Sare', 'sare']
    ];
    function deschideDetalii(id) {
        var p = dupaId[id];
        produsDetaliu = id;
        document.getElementById('md-detail-title').textContent = p.nume;
        var img = document.getElementById('md-detail-img');
        punePoza(img, p);
        img.alt = p.nume;
        document.getElementById('md-detail-meta').textContent = p.gramaj + ' · ' + lei(p.lei) + '  ' + eur(p.eur);
        document.getElementById('md-detail-ingr').textContent = p.ingrediente;
        var ingrWrap = document.getElementById('md-detail-ingr-wrap');
        if (ingrWrap) ingrWrap.style.display = p.ingrediente ? '' : 'none';
        document.getElementById('md-detail-alerg').textContent = p.alergeni || CATEGORII[p.cat].alergeni || ALERGENI_IMPLICIT;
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
                    h.appendChild(a);
                }
                rows.appendChild(h);
            }
            var row = el('div', 'md-row');
            var info = el('div');
            info.appendChild(el('div', 'md-row-name', p.nume));
            info.appendChild(el('div', 'md-row-price', (p.grup ? p.grup + ' · ' : '') + n + ' × ' + lei(p.lei) + ' = ' + lei(n * p.lei)));
            var step = el('div', 'md-step');
            var m = el('button', null, '−'); m.type = 'button'; m.setAttribute('aria-label', 'Scoate un ' + p.nume);
            var q = el('span', null, String(n));
            var a2 = el('button', null, '+'); a2.type = 'button'; a2.setAttribute('aria-label', 'Adaugă ' + p.nume);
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
        catCurenta.produse.forEach(function (p) {
            var n = lista[p.id] || 0, c = controale[p.id];
            c.qty.textContent = String(n);
            c.add.classList.toggle('has-qty', n > 0);
        });
        var t = totaluri();
        var areLista = t.buc > 0;
        bar.classList.toggle('show', areLista);
        document.body.classList.toggle('md-has-list', areLista);
        document.getElementById('md-bar-count').textContent = 'Lista mea · ' + t.buc + (t.buc === 1 ? ' produs' : ' produse');
        document.getElementById('md-bar-total').textContent = lei(t.lei);
        if (deschis === listPanel) {
            if (areLista) deseneazaLista(); else inchide();
        }
    }

    citesteLista();
    actualizeaza();

    // Când revii pe pagină cu butonul „înapoi”, browserul poate arăta pagina veche din memorie.
    // Recitim lista ca să apară și ce ai adăugat în altă categorie.
    window.addEventListener('pageshow', function (e) {
        if (e.persisted) { citesteLista(); actualizeaza(); }
    });
    window.addEventListener('storage', function (e) {
        if (e.key === CHEIE) { citesteLista(); actualizeaza(); }
    });
})();
