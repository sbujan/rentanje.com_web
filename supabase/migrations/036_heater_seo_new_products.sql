-- Heater SEO ("najam grijalice zagreb"), six new products as drafts, and
-- category copy that points visitors to the brand pages.
--
-- New products are inserted inactive with price_per_7days = 0: the owner enters
-- prices in admin and switches them on. The anchor price is stamped once a
-- real price is saved (migration 035). Their photos are product renders made
-- from the suppliers' photos, uploaded to storage beforehand.
-- Re-running changes nothing: inserts skip existing slugs and relations, and
-- the text updates replace whole fields with fixed values or guard on content.

-- 1. Heater: owns "najam grijalice"
UPDATE products SET
  name = $q$Infracrvena grijalica za terasu Blumfeldt Dark Wave 2000 W$q$,
  short_desc = $q$Infracrvena grijalica od 2000 W na stalku. Grije odmah, bez plina i bez buke, a IP65 zaštita drži je sigurnom na terasi i u vrtu.$q$,
  seo_title = $q$Najam grijalice u Zagrebu od {cijena} €/dan$q$,
  seo_description = $q$Najam grijalice u Zagrebu: infracrvena Blumfeldt Dark Wave 2000 W za terasu, vrt i zabavu vani. {cijena} € dan, {cijena3} € za 3 dana, {cijena7} € za tjedan.$q$,
  seo_keywords = ARRAY[$q$najam grijalice$q$, $q$najam grijalice Zagreb$q$, $q$najam infracrvene grijalice$q$, $q$iznajmljivanje grijalice$q$, $q$najam grijalice za terasu$q$, $q$najam vanjske grijalice$q$],
  hero_image_alt = $q$Najam infracrvene grijalice Blumfeldt Dark Wave 2000 W u Zagrebu$q$,
  description = $q$<p>Tražite najam grijalice u Zagrebu za terasu, vrt ili zabavu na otvorenom? Blumfeldt Dark Wave je infracrvena grijalica od 2000 W koja grije ljude i predmete ispred sebe, a ne zrak, pa se toplina osjeti čim je uključite. Ne treba joj plinska boca, samo utičnica.</p>
<h3>Cijena najma grijalice</h3>
<ul>
<li>1 dan: {cijena} €</li>
<li>3 dana: {cijena3} €</li>
<li>7 dana: {cijena7} €</li>
</ul>
<p>Za veći stol ili dvije strane terase iznajmite dvije grijalice, ako su slobodne u kalendaru. Grijalicu preuzimate na Naserovom trgu 4 u Zagrebu ili je dostavljamo na adresu u Zagrebu i okolici.</p>
<h3>Zašto infracrvena grijalica</h3>
<ul>
<li>Grije odmah: infracrveno zračenje grije osobe i stol, a ne zrak oko njih</li>
<li>Radi na struju od 230 V, bez plinske boce i bez ispušnih plinova</li>
<li>Nema ventilator, pa ne stvara buku</li>
<li>Zlatom presvučena karbonska cijev s malo blještanja (MinimalGlare), pa ne zasljepljuje goste</li>
<li>IP65 zaštita od prskanja vode, za terase, vrtove i natkrivene prostore</li>
</ul>
<h3>Ključne značajke</h3>
<ul>
<li>Snaga 2000 W i 9 razina grijanja</li>
<li>Timer do 24 sata i LED zaslon na dodir</li>
<li>Stalak podesiv od 110 do 178 cm, s nagibnim držačem</li>
<li>Može se montirati i na zid, pribor je u kompletu</li>
</ul>
<h3>Za koje prilike</h3>
<p>Večera na terasi, rođendan ili roštilj u vrtu, adventska ili božićna zabava u dvorištu, štand na sajmu i kutak za goste ispred lokala ili na eventu.</p>
<h3>Sigurno korištenje</h3>
<p>Grijalicu postavite stabilno, podalje od platna, zavjesa i drugih zapaljivih materijala, i držite se uputa proizvođača.</p>
<h3>Složite zimski event</h3>
<p>Uz grijalicu gosti ostaju vani i kad zahladi. Za natkriveni prostor dodajte <a href="/najam/paviljon-sator-3x3m-najam">paviljon 3x3 m</a>, za sjedenje <a href="/najam/prijenosni-ratan-stol-klupe-8-osoba-najam">pivski set za 8 osoba</a>, a ostalu opremu pogledajte u kategoriji <a href="/najam/oprema-za-evente">oprema za evente</a>.</p>$q$,
  faq = $q$[{"question": "Koliko košta najam grijalice u Zagrebu?", "answer": "Najam infracrvene grijalice Blumfeldt Dark Wave 2000 W u Zagrebu stoji {cijena} € za jedan dan, {cijena3} € za 3 dana i {cijena7} € za 7 dana. Točnu cijenu za odabrane datume vidite u kalendaru na ovoj stranici."}, {"question": "Koliko brzo grijalica zagrije?", "answer": "Odmah. Infracrvena grijalica grije osobe i predmete ispred sebe, a ne zrak, pa toplinu osjetite čim je uključite."}, {"question": "Treba li grijalici plin?", "answer": "Ne. Blumfeldt Dark Wave je električna grijalica: uključite je u običnu utičnicu od 230 V i grije. Nema plinske boce, mirisa ni ispušnih plinova."}, {"question": "Koliko struje troši grijalica?", "answer": "Na najjačoj razini troši 2000 W, odnosno 2 kWh struje na sat. Na nižim razinama troši manje."}, {"question": "Mogu li je koristiti na kiši?", "answer": "Grijalica ima IP65 zaštitu od prskanja vode, pa joj lagana kiša ne smeta. Nije namijenjena za dugo izlaganje jakoj kiši, pa je najbolje postaviti pod nadstrešnicu ili paviljon, podalje od platna."}, {"question": "Koliki je domet grijanja?", "answer": "Grijalica grije na udaljenosti od 2 do 4 metra, ovisno o razini snage. Idealna je za stol na terasi ili sjedeći kutak na otvorenom."}, {"question": "Može li se montirati na zid?", "answer": "Da. Uz stalak podesiv od 110 do 178 cm dolazi i pribor za zidnu montažu."}, {"question": "Što je MinimalGlare tehnologija?", "answer": "Karbonska cijev grijalice obložena je zlatom koje filtrira većinu vidljive crvene svjetlosti, pa grijalica grije bez neugodnog blještanja."}, {"question": "Mogu li dobiti dostavu?", "answer": "Da. Dostavljamo na adresu u Zagrebu i okolici, a cijena dostave navedena je na ovoj stranici. Izvan Zagreba cijena dostave je na upit. Možete i osobno preuzeti na Naserovom trgu 4 u Zagrebu."}]$q$::jsonb,
  schema_json = $q${"@context": "https://schema.org", "@type": "Product", "name": "Infracrvena grijalica za terasu Blumfeldt Dark Wave 2000 W", "brand": {"@type": "Brand", "name": "Blumfeldt"}}$q$::jsonb
WHERE slug = $q$blumfeldt-dark-wave-infracrvena-grijalica-najam$q$;

-- 2. Events category: no longer competes for "grijalica", links to it with the keyword
UPDATE categories SET
  seo_title = $q$Najam paviljona i stolova za evente u Zagrebu$q$,
  seo_description = $q$Iznajmite paviljon šator 3x3 m, pivski set za 8 osoba i grijalicu za evente na otvorenom u Zagrebu. Za vrtne zabave, rođendane, sajmove i domjenke.$q$,
  seo_text = replace(seo_text,
    '<a href="/najam/blumfeldt-dark-wave-infracrvena-grijalica-najam">infracrvena grijalica Blumfeldt Dark Wave</a> produžuje zabavu do kasno u noć.',
    '<a href="/najam/blumfeldt-dark-wave-infracrvena-grijalica-najam">najam grijalice</a> Blumfeldt Dark Wave produžuje zabavu do kasno u noć.')
WHERE slug = 'oprema-za-evente';

-- 3. Audio and video: say that the GoPro cameras are listed here too
UPDATE categories SET
  seo_text = replace(seo_text,
    '<h2>Projektori i platna</h2>',
    '<h2>GoPro kamere</h2>
<p>GoPro Hero 13 i Hero 10 naći ćete ovdje i u kategoriji <a href="/najam/kamere-i-dronovi">kamere i dronovi</a>. Usporedbu modela, dodatnu opremu i cijene pogledajte na stranici <a href="/najam/gopro-kamere">najam GoPro kamera</a>.</p>
<h2>Projektori i platna</h2>')
WHERE slug = 'audio-video-oprema'
  AND seo_text NOT LIKE '%<h2>GoPro kamere</h2>%';

-- 4. New products, inactive until the owner adds prices
INSERT INTO products (
  id, category_id, name, slug, short_desc, description, hero_image_url, hero_image_alt,
  price_per_day, price_per_3days, price_per_7days,
  min_rental_days, requires_deposit, deposit_amount, deposit_note,
  delivery_available, delivery_fee,
  is_active, is_featured, is_available, stock_qty, sort_order,
  weight_kg, dimensions_cm,
  seo_title, seo_description, seo_keywords, faq, schema_json
) VALUES
(
  $q$d315c522-96e4-4b03-975c-1d4d467a88d1$q$::uuid,
  (SELECT id FROM categories WHERE slug = $q$aparati-za-hranu-i-pice$q$),
  $q$Aparat za kuhano vino i čaj 25 L, Klarstein Biggie$q$, $q$aparat-za-kuhano-vino-25l-najam$q$, $q$Lonac od 25 litara sa slavinom za kuhano vino, punč, čaj i vruću vodu. Grije do 100 °C i drži napitak toplim, a služi i za pasterizaciju zimnice.$q$,
  $q$<p>Najam aparata za kuhano vino u Zagrebu za adventsku zabavu, božićni domjenak, sajam ili druženje u dvorištu. Klarstein Biggie je lonac od nehrđajućeg čelika od 25 litara sa slavinom: zagrijete kuhano vino, punč ili čaj, a gosti toče izravno u šalicu, bez grabljenja.</p>
<h3>Cijena najma aparata za kuhano vino</h3>
<ul>
<li>1 dan: {cijena} €</li>
<li>3 dana: {cijena3} €</li>
<li>7 dana: {cijena7} €</li>
</ul>
<h3>Ključne značajke</h3>
<ul>
<li>Kapacitet 25 litara, za veće društvo</li>
<li>Grijač od 2000 W i temperatura podesiva od 30 do 100 °C</li>
<li>Termostat drži odabranu temperaturu, a funkcija održavanja topline drži napitak toplim</li>
<li>Slavina od nehrđajućeg čelika za točenje izravno u šalicu</li>
<li>Timer do 180 minuta, nakon kojeg se aparat sam isključi</li>
<li>Sigurnosni prekidač zaustavlja aparat kad otvorite poklopac</li>
<li>Pokazivač razine vode i bočni odvod za lakše pražnjenje</li>
</ul>
<h3>Dimenzije i priključak</h3>
<p>Aparat je velik 38 x 45 x 47 cm i teži 4,3 kg. Kabel je dug 1,2 m i ide u običnu utičnicu od 230 V.</p>
<h3>Što dobivate u najmu</h3>
<ul>
<li>Aparat s poklopcem i slavinom</li>
<li>Umetak za pasterizaciju staklenki</li>
</ul>
<p>Vino, sastojke i šalice pripremate sami.</p>
<h3>Ukuhavanje zimnice</h3>
<p>Biggie je i pasterizator: uz umetak u lonac stanu staklenke za pekmez, ajvar ili kompot, a termostat i timer drže temperaturu cijelo vrijeme ukuhavanja.</p>
<h3>Složite zimsku zabavu</h3>
<p>Da gosti ostanu vani i kad zahladi, dodajte <a href="/najam/blumfeldt-dark-wave-infracrvena-grijalica-najam">najam grijalice</a> i <a href="/najam/paviljon-sator-3x3m-najam">paviljon 3x3 m</a>, a za pivo <a href="/najam/tocionik-za-pivu-5l-najam">točionik za pivo</a>. Ostale aparate pogledajte u kategoriji <a href="/najam/aparati-za-hranu-i-pice">aparati za hranu i piće</a>.</p>$q$,
  $q$https://dvdmhghuuvipdbwawbgw.supabase.co/storage/v1/object/public/product-images/products/aparat-za-kuhano-vino-25l-najam-hero-jmtbd3.png$q$, $q$Aparat za kuhano vino Klarstein Biggie 25 L za najam u Zagrebu$q$,
  NULL, NULL, 0,
  1, false, NULL, NULL,
  true, 20,
  false, false, true, 1, 400,
  4.3, $q$38 x 45 x 47$q$,
  $q$Najam aparata za kuhano vino od {cijena} €/dan$q$, $q$Najam aparata za kuhano vino u Zagrebu: Klarstein Biggie 25 L sa slavinom za kuhano vino, punč i čaj. Grije do 100 °C i drži toplo. Od {cijena} €/dan.$q$, ARRAY[$q$najam aparata za kuhano vino$q$, $q$najam lonca za kuhano vino$q$, $q$aparat za kuhano vino najam Zagreb$q$, $q$najam pasterizatora$q$, $q$najam lonca za vruće napitke$q$],
  $q$[{"question": "Koliko košta najam aparata za kuhano vino?", "answer": "Najam aparata za kuhano vino Klarstein Biggie 25 L u Zagrebu stoji {cijena} € za jedan dan, {cijena3} € za 3 dana i {cijena7} € za 7 dana. Točnu cijenu za odabrane datume vidite u kalendaru na ovoj stranici."}, {"question": "Koliko kuhanog vina stane u aparat?", "answer": "Lonac prima 25 litara, dovoljno za veće društvo ili cijelu večer na sajmu. Termostat drži napitak na temperaturi koju odaberete, a funkcija održavanja topline drži ga toplim i kad je gotov."}, {"question": "Može li se kuhano vino točiti izravno u šalicu?", "answer": "Da. Aparat ima slavinu od nehrđajućeg čelika, pa gosti toče sami, bez grabljenja i prolijevanja."}, {"question": "Na koju temperaturu grijati kuhano vino?", "answer": "Temperatura se podešava od 30 do 100 °C. Kuhano vino grijte ispod vrenja, na nižoj temperaturi, pa ga ostavite da se grije. Za čaj i vruću vodu možete do 100 °C."}, {"question": "Može li aparat poslužiti za zimnicu?", "answer": "Može. Klarstein Biggie je i pasterizator: s umetkom u lonac stanu staklenke, a termostat i timer do 180 minuta drže temperaturu cijelo vrijeme ukuhavanja."}, {"question": "Kako se aparat čisti?", "answer": "Unutrašnjost od nehrđajućeg čelika operite nakon korištenja i isperite slavinu, a kućište obrišite vlažnom krpom. Aparat se ne uranja u vodu."}, {"question": "Mogu li dobiti dostavu?", "answer": "Da. Dostavljamo na adresu u Zagrebu i okolici, a cijena dostave navedena je na ovoj stranici. Izvan Zagreba cijena dostave je na upit. Možete i osobno preuzeti na Naserovom trgu 4 u Zagrebu."}]$q$::jsonb,
  $q${"@context": "https://schema.org", "@type": "Product", "name": "Aparat za kuhano vino i čaj 25 L, Klarstein Biggie", "brand": {"@type": "Brand", "name": "Klarstein"}}$q$::jsonb
),
(
  $q$e7d39d59-f4bc-4193-b9c1-00729d4d72f5$q$::uuid,
  (SELECT id FROM categories WHERE slug = $q$oprema-za-evente$q$),
  $q$Visoki sklopivi koktel stol, okrugli Ø 80 cm$q$, $q$visoki-sklopivi-stol-koktel-najam$q$, $q$Okrugli barski stol visine 110 cm i promjera 80 cm za stajanje uz piće. Sklapa se, pa ga je lako prenijeti i spremiti.$q$,
  $q$<p>Najam visokog koktel stola u Zagrebu za domjenak, otvorenje, rođendan ili zabavu u dvorištu. Okrugli barski stol visine 110 cm i promjera 80 cm gosti koriste stojeći, za piće i hranu s ruke, pa u isti prostor stane više ljudi nego za stolovima sa stolicama.</p>
<h3>Cijena najma koktel stola</h3>
<ul>
<li>1 dan: {cijena} €</li>
<li>3 dana: {cijena3} €</li>
<li>7 dana: {cijena7} €</li>
</ul>
<p>Cijena vrijedi za jedan stol.</p>
<h3>Ključne značajke</h3>
<ul>
<li>Okrugla ploča promjera 80 cm</li>
<li>Visina 110 cm, za stajanje</li>
<li>Crna plastična ploča i metalni okvir s četiri noge</li>
<li>Nosivost do 75 kg</li>
<li>Sklapa se za prijevoz i spremanje</li>
</ul>
<h3>Složite event</h3>
<p>Za goste koji žele sjediti dodajte <a href="/najam/prijenosni-ratan-stol-klupe-8-osoba-najam">pivski set za 8 osoba</a>, za sunce i kišu <a href="/najam/paviljon-sator-3x3m-najam">paviljon 3x3 m</a>, a kad padne mrak <a href="/najam/blumfeldt-dark-wave-infracrvena-grijalica-najam">najam grijalice</a>. Ostalo pogledajte u kategoriji <a href="/najam/oprema-za-evente">oprema za evente</a>.</p>$q$,
  $q$https://dvdmhghuuvipdbwawbgw.supabase.co/storage/v1/object/public/product-images/products/visoki-sklopivi-stol-koktel-najam-hero-6ll6o7.png$q$, $q$Visoki sklopivi koktel stol za najam u Zagrebu$q$,
  NULL, NULL, 0,
  1, false, NULL, NULL,
  true, 20,
  false, false, true, 1, 40,
  NULL, $q$80 x 80 x 110$q$,
  $q$Najam visokog koktel stola od {cijena} €/dan$q$, $q$Najam visokog koktel stola u Zagrebu: okrugli barski stol promjera 80 cm i visine 110 cm za domjenke, otvorenja i rođendane. Sklopiv. Od {cijena} €/dan.$q$, ARRAY[$q$najam koktel stolova$q$, $q$najam visokih stolova$q$, $q$najam barskog stola$q$, $q$najam stajaćeg stola$q$, $q$najam stolova za evente Zagreb$q$],
  $q$[{"question": "Koliko košta najam koktel stola?", "answer": "Najam visokog koktel stola u Zagrebu stoji {cijena} € za jedan dan, {cijena3} € za 3 dana i {cijena7} € za 7 dana, po stolu. Točnu cijenu za odabrane datume vidite u kalendaru na ovoj stranici."}, {"question": "Koje su dimenzije stola?", "answer": "Stol je okrugao, promjera 80 cm i visine 110 cm, što je visina za stajanje uz piće. Ploča je crna plastična, a okvir metalni s četiri noge."}, {"question": "Koliko stol nosi?", "answer": "Do 75 kg. Dovoljno za piće, tanjure i dekoraciju, ali na stol se ne sjeda i ne penje."}, {"question": "Koliko osoba stane uz jedan stol?", "answer": "Uz jedan stol ugodno stoje 4 do 5 osoba. Za domjenak s više gostiju uzmite nekoliko stolova, koliko ih je slobodno vidite u kalendaru na ovoj stranici."}, {"question": "Mogu li dobiti dostavu?", "answer": "Da. Dostavljamo na adresu u Zagrebu i okolici, a cijena dostave navedena je na ovoj stranici. Izvan Zagreba cijena dostave je na upit. Možete i osobno preuzeti na Naserovom trgu 4 u Zagrebu."}]$q$::jsonb,
  $q${"@context": "https://schema.org", "@type": "Product", "name": "Visoki sklopivi koktel stol, okrugli Ø 80 cm"}$q$::jsonb
),
(
  $q$e174c547-4290-46fb-a82c-8a5709e74b47$q$::uuid,
  (SELECT id FROM categories WHERE slug = $q$oprema-za-evente$q$),
  $q$Sklopiva stolica s tapeciranim sjedalom, crna$q$, $q$sklopiva-stolica-najam$q$, $q$Sklopiva stolica s mekim sjedalom i naslonom od umjetne kože i čeličnim okvirom. Sklopljena je debela samo 5 cm, a nosi do 110 kg.$q$,
  $q$<p>Najam sklopivih stolica u Zagrebu za proslavu, radionicu, predavanje, krštenje ili zabavu kod kuće. Stolica ima tapecirano sjedalo i naslon od umjetne kože, pa je udobna i za dulje sjedenje, a čelični okvir s praškastim premazom nosi do 110 kg.</p>
<h3>Cijena najma stolice</h3>
<ul>
<li>1 dan: {cijena} €</li>
<li>3 dana: {cijena3} €</li>
<li>7 dana: {cijena7} €</li>
</ul>
<p>Cijena vrijedi za jednu stolicu. Broj stolica odaberite uz kalendar.</p>
<h3>Dimenzije</h3>
<ul>
<li>Širina 42 cm, dubina 43 cm, visina 81 cm</li>
<li>Visina sjedala 46 cm, dubina sjedala 39 cm</li>
<li>Sklopljena: 5 x 44 x 90 cm</li>
<li>Težina 4 kg</li>
<li>Nosivost do 110 kg</li>
</ul>
<h3>Složite event</h3>
<p>Uz stolice dodajte <a href="/najam/prijenosni-ratan-stol-klupe-8-osoba-najam">pivski set za 8 osoba</a>, <a href="/najam/paviljon-sator-3x3m-najam">paviljon 3x3 m</a> za vrt i <a href="/najam/blumfeldt-dark-wave-infracrvena-grijalica-najam">najam grijalice</a> za hladnije večeri. Ostalo pogledajte u kategoriji <a href="/najam/oprema-za-evente">oprema za evente</a>.</p>$q$,
  $q$https://dvdmhghuuvipdbwawbgw.supabase.co/storage/v1/object/public/product-images/products/sklopiva-stolica-najam-hero-ux7guy.png$q$, $q$Crna sklopiva stolica s tapeciranim sjedalom za najam u Zagrebu$q$,
  NULL, NULL, 0,
  1, false, NULL, NULL,
  true, 20,
  false, false, true, 1, 41,
  4, $q$42 x 43 x 81$q$,
  $q$Najam sklopivih stolica u Zagrebu od {cijena} €/dan$q$, $q$Najam sklopivih stolica u Zagrebu: crna stolica s tapeciranim sjedalom i naslonom, nosivost do 110 kg. Za proslave, radionice i evente. Od {cijena} €/dan.$q$, ARRAY[$q$najam stolica$q$, $q$najam sklopivih stolica$q$, $q$najam stolica za evente$q$, $q$najam stolica Zagreb$q$, $q$iznajmljivanje stolica$q$],
  $q$[{"question": "Koliko košta najam sklopive stolice?", "answer": "Najam sklopive stolice u Zagrebu stoji {cijena} € za jedan dan, {cijena3} € za 3 dana i {cijena7} € za 7 dana, po stolici. Točnu cijenu za odabrane datume i broj stolica vidite uz kalendar na ovoj stranici."}, {"question": "Koliko stolica mogu iznajmiti?", "answer": "Broj slobodnih stolica za vaše datume vidite uz kalendar na ovoj stranici. Za veći broj javite nam se upitom ili telefonom."}, {"question": "Je li stolica udobna za dulje sjedenje?", "answer": "Sjedalo i naslon su tapecirani i presvučeni umjetnom kožom, pa je stolica udobnija od obične plastične ili metalne sklopive stolice."}, {"question": "Koliko stolica nosi?", "answer": "Do 110 kg. Okvir je od čelika s praškastim premazom."}, {"question": "Koliko mjesta zauzimaju sklopljene stolice?", "answer": "Sklopljena stolica je velika 5 x 44 x 90 cm i teži 4 kg, pa ih više stane u prtljažnik i lako se slažu uza zid."}, {"question": "Mogu li dobiti dostavu?", "answer": "Da. Dostavljamo na adresu u Zagrebu i okolici, a cijena dostave navedena je na ovoj stranici. Izvan Zagreba cijena dostave je na upit. Možete i osobno preuzeti na Naserovom trgu 4 u Zagrebu."}]$q$::jsonb,
  $q${"@context": "https://schema.org", "@type": "Product", "name": "Sklopiva stolica s tapeciranim sjedalom, crna"}$q$::jsonb
),
(
  $q$a52fc703-e108-4da9-918b-bd6e7b658c1e$q$::uuid,
  (SELECT id FROM categories WHERE slug = $q$kamere-i-dronovi$q$),
  $q$SmallRig električni vakuumski nosač za kameru 5 inča (5399)$q$, $q$smallrig-elektricni-vakuumski-nosac-kamere-najam$q$, $q$Vakuumski nosač s motorom koji sam drži tlak, za snimanje vožnje s automobila i kadrove s glatkih ravnih površina. Magic arm s kuglastim zglobovima nosi do 5 kg na vozilu.$q$,
  $q$<p>Najam nosača kamere za auto u Zagrebu za snimanje vožnje, reklame ili vlog iz automobila. SmallRig električni vakuumski nosač ima usisnu čašicu od 5 inča s motorom koji stalno prati tlak i sam ga održava, pa čašica čvrsto drži i kad se auto trese.</p>
<h3>Cijena najma nosača</h3>
<ul>
<li>1 dan: {cijena} €</li>
<li>3 dana: {cijena3} €</li>
<li>7 dana: {cijena7} €</li>
</ul>
<h3>Ključne značajke</h3>
<ul>
<li>Usisna čašica promjera 5 inča (oko 12,7 cm) s motorom i nadzorom tlaka</li>
<li>Magic arm s dva kuglasta zgloba za bilo koji kut, okretanje za 360°</li>
<li>Na vozilu nosi kameru i opremu do 5 kg, na mirnoj površini do 40 kg okomito i 60 kg vodoravno</li>
<li>Baterija 2000 mAh za do 30 sati rada, punjenje preko USB-C za 45 minuta</li>
<li>Navoji 1/4 i 3/8 inča te NATO šina za dodatnu opremu</li>
<li>Radi od -25 do 60 °C</li>
<li>Težina 491 g</li>
</ul>
<h3>Što dobivate u najmu</h3>
<ul>
<li>Električni vakuumski nosač s magic armom i kuglastim glavama</li>
<li>Sigurnosnu uzicu</li>
<li>Zaštitni poklopac za čašicu</li>
</ul>
<h3>Sigurno na autu</h3>
<p>Čašicu stavite na čistu, suhu i ravnu površinu, a na vozilu uvijek koristite sigurnosnu uzicu iz kompleta. Prije vožnje provjerite drži li čašica.</p>
<h3>Za koje kamere</h3>
<p>Na nosač stavite akcijsku kameru poput <a href="/najam/gopro-hero-13-black-najam">GoPro Hero 13</a>, mobitel ili manji fotoaparat. Za veću kameru pogledajte <a href="/najam/tilta-hydra-alien-mini-auto-nosac-kamere-najam">Tilta Hydra Alien Mini auto nosač</a>. Ostalu opremu pogledajte u kategoriji <a href="/najam/kamere-i-dronovi">kamere i dronovi</a>.</p>$q$,
  $q$https://dvdmhghuuvipdbwawbgw.supabase.co/storage/v1/object/public/product-images/products/smallrig-elektricni-vakuumski-nosac-kamere-najam-hero-wjy2jj.png$q$, $q$SmallRig električni vakuumski nosač za kameru za najam u Zagrebu$q$,
  NULL, NULL, 0,
  1, false, NULL, NULL,
  true, 20,
  false, false, true, 1, 20,
  0.491, $q$16,3 x 11,4 x 10,6$q$,
  $q$Najam nosača kamere za auto od {cijena} €/dan$q$, $q$Najam nosača kamere za auto u Zagrebu: SmallRig električni vakuumski nosač od 5 inča s motorom i magic armom. Do 5 kg na vozilu, baterija 30 h. Od {cijena} €/dan.$q$, ARRAY[$q$najam nosača kamere za auto$q$, $q$najam vakuumskog nosača$q$, $q$vakuumski nosač za kameru najam$q$, $q$car mount najam$q$, $q$SmallRig najam$q$],
  $q$[{"question": "Koliko košta najam nosača kamere za auto?", "answer": "Najam SmallRig električnog vakuumskog nosača u Zagrebu stoji {cijena} € za jedan dan, {cijena3} € za 3 dana i {cijena7} € za 7 dana. Točnu cijenu za odabrane datume vidite u kalendaru na ovoj stranici."}, {"question": "Koliko teška kamera smije biti?", "answer": "Na vozilu nosač drži kameru i opremu do 5 kg. Na mirnoj površini drži do 40 kg okomito i do 60 kg vodoravno."}, {"question": "Kako nosač drži na autu?", "answer": "Motor u čašici stalno prati tlak i sam ga održava. Čašicu stavite na čistu, suhu i ravnu površinu, a na vozilu uvijek koristite sigurnosnu uzicu iz kompleta."}, {"question": "Koliko traje baterija?", "answer": "Baterija od 2000 mAh drži motor do 30 sati, a preko USB-C se napuni za 45 minuta."}, {"question": "Što dobivam u najmu?", "answer": "Električni vakuumski nosač s magic armom i kuglastim glavama, sigurnosnu uzicu i zaštitni poklopac za čašicu. Kamera nije uključena."}, {"question": "Mogu li dobiti dostavu?", "answer": "Da. Dostavljamo na adresu u Zagrebu i okolici, a cijena dostave navedena je na ovoj stranici. Izvan Zagreba cijena dostave je na upit. Možete i osobno preuzeti na Naserovom trgu 4 u Zagrebu."}]$q$::jsonb,
  $q${"@context": "https://schema.org", "@type": "Product", "name": "SmallRig električni vakuumski nosač za kameru 5 inča (5399)", "brand": {"@type": "Brand", "name": "SmallRig"}}$q$::jsonb
),
(
  $q$9935cfe3-6445-4c8a-a51c-fde3c3d92822$q$::uuid,
  (SELECT id FROM categories WHERE slug = $q$kamere-i-dronovi$q$),
  $q$SmallRig vakuumski nosač za akcijsku kameru i mobitel (4347)$q$, $q$smallrig-vakuumski-nosac-akcijske-kamere-najam$q$, $q$Mali vakuumski nosač s magnetom za akcijsku kameru ili mobitel. Drži se na suhim, glatkim i ravnim površinama i na limu automobila.$q$,
  $q$<p>Najam vakuumskog nosača za GoPro i druge akcijske kamere u Zagrebu. SmallRig nosač kombinira silikonsku usisnu čašicu i magnet: na limu automobila magnet drži nosač i ako čašica popusti, pa je pogodan za snimanje vožnje.</p>
<h3>Cijena najma nosača</h3>
<ul>
<li>1 dan: {cijena} €</li>
<li>3 dana: {cijena3} €</li>
<li>7 dana: {cijena7} €</li>
</ul>
<h3>Ključne značajke</h3>
<ul>
<li>Silikonska usisna čašica s magnetom</li>
<li>Nosač za akcijsku kameru s GoPro priključkom i vijak od 1/4 inča</li>
<li>Držač za mobitel širine od 56 do 86 mm i debljine do 9 mm</li>
<li>Okretni adapter za lakše namještanje kadra</li>
<li>Na autu nosi do 0,35 kg pri brzini do 120 km/h, na ravnoj cesti</li>
<li>Radi od -20 do 60 °C, težina 188 g</li>
</ul>
<h3>Na koje površine</h3>
<p>Čašica se drži na suhim, ravnim i glatkim površinama, a magnet na željezu: lim automobila, metalna vrata ili ograda. Ne stavljajte je na neobojeno drvo, mramor, mat staklo ni teksturirane zidove.</p>
<h3>Kada nije dobar izbor</h3>
<p>Nosač nije za surfanje, skijanje ni druge sportove s jakim udarcima, a ne smije dulje biti na kiši ili u vodi. Na autu koristite uzicu i provjerite čašicu prije vožnje i svakih sat vremena. Za skijanje i bicikl bolji je nosač za kacigu ili prsa.</p>
<h3>Za koje kamere</h3>
<p>Nosač je napravljen za akcijske kamere poput <a href="/najam/gopro-hero-13-black-najam">GoPro Hero 13</a> i <a href="/najam/gopro-hero-10-black-kamera-najam">GoPro Hero 10</a>. Sve kamere pogledajte na stranici <a href="/najam/gopro-kamere">najam GoPro kamera</a>.</p>$q$,
  $q$https://dvdmhghuuvipdbwawbgw.supabase.co/storage/v1/object/public/product-images/products/smallrig-vakuumski-nosac-akcijske-kamere-najam-hero-it0bq6.png$q$, $q$SmallRig vakuumski nosač za akcijsku kameru i mobitel za najam u Zagrebu$q$,
  NULL, NULL, 0,
  1, false, NULL, NULL,
  true, 20,
  false, false, true, 1, 21,
  0.188, $q$14,2 x 8 x 8$q$,
  $q$Najam vakuumskog nosača za GoPro od {cijena} €/dan$q$, $q$Najam vakuumskog nosača za GoPro i mobitel u Zagrebu: SmallRig čašica s magnetom za auto i glatke površine, do 0,35 kg pri 120 km/h. Od {cijena} €/dan.$q$, ARRAY[$q$najam nosača za GoPro$q$, $q$vakuumski nosač za akcijsku kameru najam$q$, $q$nosač za GoPro na auto$q$, $q$najam držača za mobitel$q$, $q$SmallRig 4347 najam$q$],
  $q$[{"question": "Koliko košta najam vakuumskog nosača za GoPro?", "answer": "Najam SmallRig vakuumskog nosača za akcijsku kameru u Zagrebu stoji {cijena} € za jedan dan, {cijena3} € za 3 dana i {cijena7} € za 7 dana. Točnu cijenu za odabrane datume vidite u kalendaru na ovoj stranici."}, {"question": "Koje kamere stanu na nosač?", "answer": "Akcijske kamere s GoPro priključkom i kamere s navojem od 1/4 inča. U kompletu je i držač za mobitel širine od 56 do 86 mm i debljine do 9 mm."}, {"question": "Može li nosač na auto?", "answer": "Može. Na limu automobila nosi do 0,35 kg pri brzini do 120 km/h na ravnoj cesti, a magnet ga drži i ako čašica popusti. Koristite uzicu i provjerite čašicu prije vožnje i svakih sat vremena."}, {"question": "Mogu li ga koristiti za skijanje?", "answer": "Ne. Proizvođač ga ne preporučuje za skijanje, surfanje ni druge sportove s jakim udarcima. Za skijanje je bolji nosač za kacigu ili prsa."}, {"question": "Što dobivam u najmu?", "answer": "Vakuumsku čašicu s magnetom, okretni adapter, nosač za akcijsku kameru i držač za mobitel. Kamera nije uključena."}, {"question": "Mogu li dobiti dostavu?", "answer": "Da. Dostavljamo na adresu u Zagrebu i okolici, a cijena dostave navedena je na ovoj stranici. Izvan Zagreba cijena dostave je na upit. Možete i osobno preuzeti na Naserovom trgu 4 u Zagrebu."}]$q$::jsonb,
  $q${"@context": "https://schema.org", "@type": "Product", "name": "SmallRig vakuumski nosač za akcijsku kameru i mobitel (4347)", "brand": {"@type": "Brand", "name": "SmallRig"}}$q$::jsonb
),
(
  $q$a75ef1b0-bb3c-46e7-a1d7-94618f597729$q$::uuid,
  (SELECT id FROM categories WHERE slug = $q$kamere-i-dronovi$q$),
  $q$MicroSD kartica SanDisk Extreme 256 GB$q$, $q$microsd-kartica-sandisk-extreme-256gb-najam$q$, $q$Brza microSDXC kartica od 256 GB za akcijske kamere i dronove: čitanje do 190 MB/s, pisanje do 130 MB/s, oznake U3 i V30 za 4K video. Uz SD adapter.$q$,
  $q$<p>Najam microSD kartice u Zagrebu uz kameru ili dron. SanDisk Extreme 256 GB je brza microSDXC kartica s oznakama U3 i V30, kakvu akcijske kamere i dronovi traže za snimanje 4K videa bez prekida.</p>
<h3>Cijena najma kartice</h3>
<ul>
<li>1 dan: {cijena} €</li>
<li>3 dana: {cijena3} €</li>
<li>7 dana: {cijena7} €</li>
</ul>
<h3>Ključne značajke</h3>
<ul>
<li>Kapacitet 256 GB</li>
<li>Čitanje do 190 MB/s, pisanje do 130 MB/s</li>
<li>UHS-I, U3, V30 i A2</li>
<li>SD adapter u kompletu, za čitanje na računalu</li>
<li>Prema proizvođaču otporna na udarce, vodu, temperaturu i rendgen</li>
</ul>
<h3>Koliko stane</h3>
<p>Ovisno o kameri i postavkama, na 256 GB stane nekoliko sati 4K videa, dovoljno za cijeli dan na moru ili skijanju.</p>
<h3>Prije povrata</h3>
<p>Snimke prebacite na mobitel ili računalo prije nego što vratite karticu.</p>
<h3>Za koje uređaje</h3>
<p>Kartica odgovara akcijskim kamerama poput <a href="/najam/gopro-hero-13-black-najam">GoPro Hero 13</a> i <a href="/najam/insta360-x5-360-kamera-najam">Insta360 X5</a> te dronovima poput <a href="/najam/dji-mini-2-dron-fly-more-najam">DJI Mini 2</a>. Sve kamere pogledajte u kategoriji <a href="/najam/kamere-i-dronovi">kamere i dronovi</a>.</p>$q$,
  $q$https://dvdmhghuuvipdbwawbgw.supabase.co/storage/v1/object/public/product-images/products/microsd-kartica-sandisk-extreme-256gb-najam-hero-qcdlr0.png$q$, $q$MicroSD kartica SanDisk Extreme 256 GB za najam u Zagrebu$q$,
  NULL, NULL, 0,
  1, false, NULL, NULL,
  true, 20,
  false, false, true, 1, 22,
  NULL, NULL,
  $q$Najam microSD kartice 256 GB od {cijena} €/dan$q$, $q$Najam microSD kartice SanDisk Extreme 256 GB u Zagrebu za GoPro, DJI i Insta360: U3 i V30 za 4K video, čitanje do 190 MB/s, uz SD adapter. Od {cijena} €/dan.$q$, ARRAY[$q$najam microSD kartice$q$, $q$najam memorijske kartice$q$, $q$memorijska kartica za GoPro najam$q$, $q$microSD 256 GB najam$q$, $q$SanDisk Extreme najam$q$],
  $q$[{"question": "Koliko košta najam microSD kartice?", "answer": "Najam microSD kartice SanDisk Extreme 256 GB u Zagrebu stoji {cijena} € za jedan dan, {cijena3} € za 3 dana i {cijena7} € za 7 dana. Točnu cijenu za odabrane datume vidite u kalendaru na ovoj stranici."}, {"question": "Radi li kartica u GoPro kameri?", "answer": "Da. SanDisk Extreme ima oznake U3 i V30, brzinu koju akcijske kamere poput GoPro, DJI Osmo Action i Insta360 traže za 4K video."}, {"question": "Koliko videa stane na 256 GB?", "answer": "Ovisno o kameri, rezoluciji i postavkama, nekoliko sati 4K videa, dovoljno za cijeli dan snimanja."}, {"question": "Kako prebaciti snimke na računalo?", "answer": "Uz karticu dobivate SD adapter: stavite karticu u adapter, a adapter u čitač kartica na računalu. Snimke možete prebaciti i iz kamere na mobitel preko aplikacije proizvođača."}, {"question": "Mogu li dobiti dostavu?", "answer": "Da. Dostavljamo na adresu u Zagrebu i okolici, a cijena dostave navedena je na ovoj stranici. Izvan Zagreba cijena dostave je na upit. Možete i osobno preuzeti na Naserovom trgu 4 u Zagrebu."}]$q$::jsonb,
  $q${"@context": "https://schema.org", "@type": "Product", "name": "MicroSD kartica SanDisk Extreme 256 GB", "brand": {"@type": "Brand", "name": "SanDisk"}}$q$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

-- 5. Related products of the new ones (hidden while a target is inactive)
INSERT INTO product_relations (product_id, related_id, type, sort_order) VALUES
($q$d315c522-96e4-4b03-975c-1d4d467a88d1$q$::uuid, (SELECT id FROM products WHERE slug = $q$tocionik-za-pivu-5l-najam$q$), 'connected', 0),
($q$d315c522-96e4-4b03-975c-1d4d467a88d1$q$::uuid, (SELECT id FROM products WHERE slug = $q$blumfeldt-dark-wave-infracrvena-grijalica-najam$q$), 'connected', 1),
($q$d315c522-96e4-4b03-975c-1d4d467a88d1$q$::uuid, (SELECT id FROM products WHERE slug = $q$paviljon-sator-3x3m-najam$q$), 'connected', 2),
($q$d315c522-96e4-4b03-975c-1d4d467a88d1$q$::uuid, (SELECT id FROM products WHERE slug = $q$aparat-za-kokice-s-kolicima-vevor-najam$q$), 'connected', 3),
($q$e7d39d59-f4bc-4193-b9c1-00729d4d72f5$q$::uuid, $q$e174c547-4290-46fb-a82c-8a5709e74b47$q$::uuid, 'connected', 0),
($q$e7d39d59-f4bc-4193-b9c1-00729d4d72f5$q$::uuid, (SELECT id FROM products WHERE slug = $q$prijenosni-ratan-stol-klupe-8-osoba-najam$q$), 'connected', 1),
($q$e7d39d59-f4bc-4193-b9c1-00729d4d72f5$q$::uuid, (SELECT id FROM products WHERE slug = $q$paviljon-sator-3x3m-najam$q$), 'connected', 2),
($q$e7d39d59-f4bc-4193-b9c1-00729d4d72f5$q$::uuid, (SELECT id FROM products WHERE slug = $q$blumfeldt-dark-wave-infracrvena-grijalica-najam$q$), 'connected', 3),
($q$e174c547-4290-46fb-a82c-8a5709e74b47$q$::uuid, $q$e7d39d59-f4bc-4193-b9c1-00729d4d72f5$q$::uuid, 'connected', 0),
($q$e174c547-4290-46fb-a82c-8a5709e74b47$q$::uuid, (SELECT id FROM products WHERE slug = $q$prijenosni-ratan-stol-klupe-8-osoba-najam$q$), 'connected', 1),
($q$e174c547-4290-46fb-a82c-8a5709e74b47$q$::uuid, (SELECT id FROM products WHERE slug = $q$paviljon-sator-3x3m-najam$q$), 'connected', 2),
($q$e174c547-4290-46fb-a82c-8a5709e74b47$q$::uuid, (SELECT id FROM products WHERE slug = $q$blumfeldt-dark-wave-infracrvena-grijalica-najam$q$), 'connected', 3),
($q$a52fc703-e108-4da9-918b-bd6e7b658c1e$q$::uuid, (SELECT id FROM products WHERE slug = $q$gopro-hero-13-black-najam$q$), 'connected', 0),
($q$a52fc703-e108-4da9-918b-bd6e7b658c1e$q$::uuid, (SELECT id FROM products WHERE slug = $q$tilta-hydra-alien-mini-auto-nosac-kamere-najam$q$), 'connected', 1),
($q$a52fc703-e108-4da9-918b-bd6e7b658c1e$q$::uuid, $q$9935cfe3-6445-4c8a-a51c-fde3c3d92822$q$::uuid, 'connected', 2),
($q$a52fc703-e108-4da9-918b-bd6e7b658c1e$q$::uuid, $q$a75ef1b0-bb3c-46e7-a1d7-94618f597729$q$::uuid, 'connected', 3),
($q$9935cfe3-6445-4c8a-a51c-fde3c3d92822$q$::uuid, (SELECT id FROM products WHERE slug = $q$gopro-hero-13-black-najam$q$), 'connected', 0),
($q$9935cfe3-6445-4c8a-a51c-fde3c3d92822$q$::uuid, (SELECT id FROM products WHERE slug = $q$gopro-hero-10-black-kamera-najam$q$), 'connected', 1),
($q$9935cfe3-6445-4c8a-a51c-fde3c3d92822$q$::uuid, $q$a75ef1b0-bb3c-46e7-a1d7-94618f597729$q$::uuid, 'connected', 2),
($q$9935cfe3-6445-4c8a-a51c-fde3c3d92822$q$::uuid, $q$a52fc703-e108-4da9-918b-bd6e7b658c1e$q$::uuid, 'connected', 3),
($q$a75ef1b0-bb3c-46e7-a1d7-94618f597729$q$::uuid, (SELECT id FROM products WHERE slug = $q$gopro-hero-13-black-najam$q$), 'connected', 0),
($q$a75ef1b0-bb3c-46e7-a1d7-94618f597729$q$::uuid, (SELECT id FROM products WHERE slug = $q$insta360-x5-360-kamera-najam$q$), 'connected', 1),
($q$a75ef1b0-bb3c-46e7-a1d7-94618f597729$q$::uuid, (SELECT id FROM products WHERE slug = $q$dji-osmo-action-5-pro-najam$q$), 'connected', 2),
($q$a75ef1b0-bb3c-46e7-a1d7-94618f597729$q$::uuid, (SELECT id FROM products WHERE slug = $q$dji-mini-2-dron-fly-more-najam$q$), 'connected', 3)
ON CONFLICT (product_id, related_id, type) DO NOTHING;

-- 6. Existing products get the new ones at the end of their related list
INSERT INTO product_relations (product_id, related_id, type, sort_order)
SELECT (SELECT id FROM products WHERE slug = $q$gopro-hero-13-black-najam$q$), $q$a75ef1b0-bb3c-46e7-a1d7-94618f597729$q$::uuid, 'connected', (SELECT coalesce(max(sort_order), -1) + 1 FROM product_relations WHERE product_id = (SELECT id FROM products WHERE slug = $q$gopro-hero-13-black-najam$q$) AND type = 'connected')
WHERE EXISTS (SELECT 1 FROM products WHERE slug = $q$gopro-hero-13-black-najam$q$)
ON CONFLICT (product_id, related_id, type) DO NOTHING;
INSERT INTO product_relations (product_id, related_id, type, sort_order)
SELECT (SELECT id FROM products WHERE slug = $q$gopro-hero-13-black-najam$q$), $q$9935cfe3-6445-4c8a-a51c-fde3c3d92822$q$::uuid, 'connected', (SELECT coalesce(max(sort_order), -1) + 1 FROM product_relations WHERE product_id = (SELECT id FROM products WHERE slug = $q$gopro-hero-13-black-najam$q$) AND type = 'connected')
WHERE EXISTS (SELECT 1 FROM products WHERE slug = $q$gopro-hero-13-black-najam$q$)
ON CONFLICT (product_id, related_id, type) DO NOTHING;
INSERT INTO product_relations (product_id, related_id, type, sort_order)
SELECT (SELECT id FROM products WHERE slug = $q$gopro-hero-13-black-najam$q$), $q$a52fc703-e108-4da9-918b-bd6e7b658c1e$q$::uuid, 'connected', (SELECT coalesce(max(sort_order), -1) + 1 FROM product_relations WHERE product_id = (SELECT id FROM products WHERE slug = $q$gopro-hero-13-black-najam$q$) AND type = 'connected')
WHERE EXISTS (SELECT 1 FROM products WHERE slug = $q$gopro-hero-13-black-najam$q$)
ON CONFLICT (product_id, related_id, type) DO NOTHING;
INSERT INTO product_relations (product_id, related_id, type, sort_order)
SELECT (SELECT id FROM products WHERE slug = $q$gopro-hero-10-black-kamera-najam$q$), $q$a75ef1b0-bb3c-46e7-a1d7-94618f597729$q$::uuid, 'connected', (SELECT coalesce(max(sort_order), -1) + 1 FROM product_relations WHERE product_id = (SELECT id FROM products WHERE slug = $q$gopro-hero-10-black-kamera-najam$q$) AND type = 'connected')
WHERE EXISTS (SELECT 1 FROM products WHERE slug = $q$gopro-hero-10-black-kamera-najam$q$)
ON CONFLICT (product_id, related_id, type) DO NOTHING;
INSERT INTO product_relations (product_id, related_id, type, sort_order)
SELECT (SELECT id FROM products WHERE slug = $q$gopro-hero-10-black-kamera-najam$q$), $q$9935cfe3-6445-4c8a-a51c-fde3c3d92822$q$::uuid, 'connected', (SELECT coalesce(max(sort_order), -1) + 1 FROM product_relations WHERE product_id = (SELECT id FROM products WHERE slug = $q$gopro-hero-10-black-kamera-najam$q$) AND type = 'connected')
WHERE EXISTS (SELECT 1 FROM products WHERE slug = $q$gopro-hero-10-black-kamera-najam$q$)
ON CONFLICT (product_id, related_id, type) DO NOTHING;
INSERT INTO product_relations (product_id, related_id, type, sort_order)
SELECT (SELECT id FROM products WHERE slug = $q$dji-osmo-action-5-pro-najam$q$), $q$a75ef1b0-bb3c-46e7-a1d7-94618f597729$q$::uuid, 'connected', (SELECT coalesce(max(sort_order), -1) + 1 FROM product_relations WHERE product_id = (SELECT id FROM products WHERE slug = $q$dji-osmo-action-5-pro-najam$q$) AND type = 'connected')
WHERE EXISTS (SELECT 1 FROM products WHERE slug = $q$dji-osmo-action-5-pro-najam$q$)
ON CONFLICT (product_id, related_id, type) DO NOTHING;
INSERT INTO product_relations (product_id, related_id, type, sort_order)
SELECT (SELECT id FROM products WHERE slug = $q$dji-osmo-action-5-pro-najam$q$), $q$9935cfe3-6445-4c8a-a51c-fde3c3d92822$q$::uuid, 'connected', (SELECT coalesce(max(sort_order), -1) + 1 FROM product_relations WHERE product_id = (SELECT id FROM products WHERE slug = $q$dji-osmo-action-5-pro-najam$q$) AND type = 'connected')
WHERE EXISTS (SELECT 1 FROM products WHERE slug = $q$dji-osmo-action-5-pro-najam$q$)
ON CONFLICT (product_id, related_id, type) DO NOTHING;
INSERT INTO product_relations (product_id, related_id, type, sort_order)
SELECT (SELECT id FROM products WHERE slug = $q$insta360-x5-360-kamera-najam$q$), $q$a75ef1b0-bb3c-46e7-a1d7-94618f597729$q$::uuid, 'connected', (SELECT coalesce(max(sort_order), -1) + 1 FROM product_relations WHERE product_id = (SELECT id FROM products WHERE slug = $q$insta360-x5-360-kamera-najam$q$) AND type = 'connected')
WHERE EXISTS (SELECT 1 FROM products WHERE slug = $q$insta360-x5-360-kamera-najam$q$)
ON CONFLICT (product_id, related_id, type) DO NOTHING;
INSERT INTO product_relations (product_id, related_id, type, sort_order)
SELECT (SELECT id FROM products WHERE slug = $q$dji-mini-2-dron-fly-more-najam$q$), $q$a75ef1b0-bb3c-46e7-a1d7-94618f597729$q$::uuid, 'connected', (SELECT coalesce(max(sort_order), -1) + 1 FROM product_relations WHERE product_id = (SELECT id FROM products WHERE slug = $q$dji-mini-2-dron-fly-more-najam$q$) AND type = 'connected')
WHERE EXISTS (SELECT 1 FROM products WHERE slug = $q$dji-mini-2-dron-fly-more-najam$q$)
ON CONFLICT (product_id, related_id, type) DO NOTHING;
INSERT INTO product_relations (product_id, related_id, type, sort_order)
SELECT (SELECT id FROM products WHERE slug = $q$tilta-hydra-alien-mini-auto-nosac-kamere-najam$q$), $q$a52fc703-e108-4da9-918b-bd6e7b658c1e$q$::uuid, 'connected', (SELECT coalesce(max(sort_order), -1) + 1 FROM product_relations WHERE product_id = (SELECT id FROM products WHERE slug = $q$tilta-hydra-alien-mini-auto-nosac-kamere-najam$q$) AND type = 'connected')
WHERE EXISTS (SELECT 1 FROM products WHERE slug = $q$tilta-hydra-alien-mini-auto-nosac-kamere-najam$q$)
ON CONFLICT (product_id, related_id, type) DO NOTHING;
INSERT INTO product_relations (product_id, related_id, type, sort_order)
SELECT (SELECT id FROM products WHERE slug = $q$blumfeldt-dark-wave-infracrvena-grijalica-najam$q$), $q$d315c522-96e4-4b03-975c-1d4d467a88d1$q$::uuid, 'connected', (SELECT coalesce(max(sort_order), -1) + 1 FROM product_relations WHERE product_id = (SELECT id FROM products WHERE slug = $q$blumfeldt-dark-wave-infracrvena-grijalica-najam$q$) AND type = 'connected')
WHERE EXISTS (SELECT 1 FROM products WHERE slug = $q$blumfeldt-dark-wave-infracrvena-grijalica-najam$q$)
ON CONFLICT (product_id, related_id, type) DO NOTHING;
INSERT INTO product_relations (product_id, related_id, type, sort_order)
SELECT (SELECT id FROM products WHERE slug = $q$blumfeldt-dark-wave-infracrvena-grijalica-najam$q$), $q$e7d39d59-f4bc-4193-b9c1-00729d4d72f5$q$::uuid, 'connected', (SELECT coalesce(max(sort_order), -1) + 1 FROM product_relations WHERE product_id = (SELECT id FROM products WHERE slug = $q$blumfeldt-dark-wave-infracrvena-grijalica-najam$q$) AND type = 'connected')
WHERE EXISTS (SELECT 1 FROM products WHERE slug = $q$blumfeldt-dark-wave-infracrvena-grijalica-najam$q$)
ON CONFLICT (product_id, related_id, type) DO NOTHING;
INSERT INTO product_relations (product_id, related_id, type, sort_order)
SELECT (SELECT id FROM products WHERE slug = $q$prijenosni-ratan-stol-klupe-8-osoba-najam$q$), $q$e7d39d59-f4bc-4193-b9c1-00729d4d72f5$q$::uuid, 'connected', (SELECT coalesce(max(sort_order), -1) + 1 FROM product_relations WHERE product_id = (SELECT id FROM products WHERE slug = $q$prijenosni-ratan-stol-klupe-8-osoba-najam$q$) AND type = 'connected')
WHERE EXISTS (SELECT 1 FROM products WHERE slug = $q$prijenosni-ratan-stol-klupe-8-osoba-najam$q$)
ON CONFLICT (product_id, related_id, type) DO NOTHING;
INSERT INTO product_relations (product_id, related_id, type, sort_order)
SELECT (SELECT id FROM products WHERE slug = $q$prijenosni-ratan-stol-klupe-8-osoba-najam$q$), $q$e174c547-4290-46fb-a82c-8a5709e74b47$q$::uuid, 'connected', (SELECT coalesce(max(sort_order), -1) + 1 FROM product_relations WHERE product_id = (SELECT id FROM products WHERE slug = $q$prijenosni-ratan-stol-klupe-8-osoba-najam$q$) AND type = 'connected')
WHERE EXISTS (SELECT 1 FROM products WHERE slug = $q$prijenosni-ratan-stol-klupe-8-osoba-najam$q$)
ON CONFLICT (product_id, related_id, type) DO NOTHING;
INSERT INTO product_relations (product_id, related_id, type, sort_order)
SELECT (SELECT id FROM products WHERE slug = $q$paviljon-sator-3x3m-najam$q$), $q$e7d39d59-f4bc-4193-b9c1-00729d4d72f5$q$::uuid, 'connected', (SELECT coalesce(max(sort_order), -1) + 1 FROM product_relations WHERE product_id = (SELECT id FROM products WHERE slug = $q$paviljon-sator-3x3m-najam$q$) AND type = 'connected')
WHERE EXISTS (SELECT 1 FROM products WHERE slug = $q$paviljon-sator-3x3m-najam$q$)
ON CONFLICT (product_id, related_id, type) DO NOTHING;
INSERT INTO product_relations (product_id, related_id, type, sort_order)
SELECT (SELECT id FROM products WHERE slug = $q$paviljon-sator-3x3m-najam$q$), $q$e174c547-4290-46fb-a82c-8a5709e74b47$q$::uuid, 'connected', (SELECT coalesce(max(sort_order), -1) + 1 FROM product_relations WHERE product_id = (SELECT id FROM products WHERE slug = $q$paviljon-sator-3x3m-najam$q$) AND type = 'connected')
WHERE EXISTS (SELECT 1 FROM products WHERE slug = $q$paviljon-sator-3x3m-najam$q$)
ON CONFLICT (product_id, related_id, type) DO NOTHING;
INSERT INTO product_relations (product_id, related_id, type, sort_order)
SELECT (SELECT id FROM products WHERE slug = $q$tocionik-za-pivu-5l-najam$q$), $q$d315c522-96e4-4b03-975c-1d4d467a88d1$q$::uuid, 'connected', (SELECT coalesce(max(sort_order), -1) + 1 FROM product_relations WHERE product_id = (SELECT id FROM products WHERE slug = $q$tocionik-za-pivu-5l-najam$q$) AND type = 'connected')
WHERE EXISTS (SELECT 1 FROM products WHERE slug = $q$tocionik-za-pivu-5l-najam$q$)
ON CONFLICT (product_id, related_id, type) DO NOTHING;
