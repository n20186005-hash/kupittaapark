import type { Locale } from '@/i18n/routing';

type Localized = readonly [en: string, fi: string, sv: string, zh: string];

const kinds = {
  outdoors: ['Public outdoor stop', 'Julkinen ulkokohde', 'Offentligt utomhusmål', '公共户外景点'],
  museum: ['Museum', 'Museo', 'Museum', '博物馆'],
  swim: ['Outdoor swimming arena', 'Maauimala', 'Utomhusbad', '户外泳池'],
  play: ['Family activity park', 'Perheiden toimintapuisto', 'Aktivitetspark för familjer', '亲子活动公园'],
  event: ['Sports venue', 'Liikuntapaikka', 'Idrottsanläggning', '体育场馆'],
  rail: ['Railway station', 'Rautatieasema', 'Järnvägsstation', '火车站'],
  church: ['Church', 'Kirkko', 'Kyrka', '教堂'],
  library: ['Public library', 'Yleinen kirjasto', 'Offentligt bibliotek', '公共图书馆'],
  market: ['Indoor market', 'Kauppahalli', 'Saluhall', '室内市场'],
  crossing: ['Public transport attraction', 'Joukkoliikennekohde', 'Besöksmål i kollektivtrafiken', '公共交通体验'],
} satisfies Record<string, Localized>;

type Kind = keyof typeof kinds;
type Visit = { kind: Kind; address: string; hours?: Localized; fee?: Localized; source?: string };

const visits: Record<string, Visit> = {
  'kupittaa-spring': { kind: 'outdoors', address: 'Blomberginaukio · Kupittaanpuisto' },
  'kupittaa-bird-pond': { kind: 'outdoors', address: 'Kupittaanpuisto · Kupittaankatu', hours: ['Outdoor viewing. Birds winter away from the pond.', 'Ulkoalue. Linnut talvehtivat muualla.', 'Utomhus. Fåglarna övervintrar på annan plats.', '可从步道观赏。鸟类冬季迁回饲养场。'] },
  'kupittaa-outdoor-pool': { kind: 'swim', address: 'Blomberginaukio 12' },
  'kupittaa-adventure-park': { kind: 'play', address: 'Kupittaankatu 2' },
  'kupittaa-ball-game-hall': { kind: 'event', address: 'Lemminkäisenkatu 32a' },
  'kupittaa-station': { kind: 'rail', address: 'Tykistökatu 2' },
  'veritas-stadion': { kind: 'event', address: 'Hippoksentie 6' },
  'vartiovuori-park': { kind: 'outdoors', address: 'Vartiovuorenpuisto' },
  luostarinmaki: { kind: 'museum', address: 'Vartiovuorenkatu 2', source: 'https://luostarinmaki.fi/en/opening-times-and-prices/',
    hours: ['8–31 Dec 2026: Tue–Sun 10:00–17:00, except 23 and 31 Dec 10:00–15:00 and 24–25 Dec closed.', '8.–31.12.2026 ti–su 10–17. 23. ja 31.12. klo 10–15, 24.–25.12. suljettu.', '8–31 dec 2026 tis–sön 10–17. 23 och 31 dec kl. 10–15, stängt 24–25 dec.', '2026 年 12 月 8–31 日周二至周日 10:00–17:00。12 月 23 日和 31 日开放至 15:00，24–25 日闭馆。'],
    fee: ['Adults €12, ages 7–15 €5, concessions €6, family €29', 'Aikuiset 12 €, 7–15-vuotiaat 5 €, alennusryhmät 6 €, perhe 29 €', 'Vuxna 12 €, 7–15 år 5 €, rabattgrupper 6 €, familj 29 €', '成人 €12，7–15 岁 €5，优惠票 €6，家庭票 €29'] },
  'turku-cathedral': { kind: 'church', address: 'Tuomiokirkonkatu 1', hours: ['Closed for renovation 9 February 2026–2 December 2028', 'Suljettu peruskorjauksen vuoksi 9.2.2026–2.12.2028', 'Stängd för renovering 9.2.2026–2.12.2028', '2026 年 2 月 9 日至 2028 年 12 月 2 日闭馆修缮'], fee: ['Free exterior stop from the public riverbank', 'Ulkoa nähtävissä maksutta jokirannalta', 'Gratis att se utifrån från åstranden', '从公共河岸看外观免费'] },
  'old-great-square': { kind: 'outdoors', address: 'Vanha Suurtori' },
  'sibelius-museum': { kind: 'museum', address: 'Piispankatu 17', source: 'https://sibeliusmuseum.fi/en/', hours: ['Wed and Fri–Sun 11:00–16:00, Thu 11:00–18:00', 'Ke ja pe–su 11–16, to 11–18', 'Ons och fre–sön 11–16, tors 11–18', '周三及周五至周日 11:00–16:00，周四 11:00–18:00'], fee: ['Adults €10, concessions €8, under 18 free', 'Aikuiset 10 €, alennusryhmät 8 €, alle 18-vuotiaat ilmaiseksi', 'Vuxna 10 €, rabattgrupper 8 €, under 18 gratis', '成人 €10，优惠票 €8，18 岁以下免费'] },
  'ett-hem-museum': { kind: 'museum', address: 'Piispankatu 14', hours: ['Seasonal museum. The museum publishes summer and exhibition dates.', 'Kausimuseo. Katso kesä- ja näyttelyajat museon sivulta.', 'Säsongsmuseum. Se sommar- och utställningstiderna hos museet.', '季节性开放，夏季及特展日期见馆方日历。'] },
  'aboa-vetus-ars-nova': { kind: 'museum', address: 'Itäinen Rantakatu 4–6' },
  'turku-main-library': { kind: 'library', address: 'Linnankatu 2', source: 'https://www.turku.fi/en/library', hours: ['Mon–Fri 09:00–20:00, Sat–Sun 11:00–17:00', 'Ma–pe 9–20, la–su 11–17', 'Mån–fre 9–20, lör–sön 11–17', '周一至周五 09:00–20:00，周六及周日 11:00–17:00'] },
  'turku-market-hall': { kind: 'market', address: 'Eerikinkatu 16', source: 'https://kauppahalli.fi/en/turun-kauppahalli-in-english/', hours: ['Mon–Fri 08:00–18:00, Sat 08:00–16:00, closed Sun', 'Ma–pe 8–18, la 8–16, su suljettu', 'Mån–fre 8–18, lör 8–16, stängt sön', '周一至周五 08:00–18:00，周六 08:00–16:00，周日休息'] },
  'turku-market-square': { kind: 'outdoors', address: 'Kauppatori' },
  'turku-biological-museum': { kind: 'museum', address: 'Neitsytpolku 1', source: 'https://www.turku.fi/en/biological-museum' },
  'pharmacy-museum': { kind: 'museum', address: 'Läntinen Rantakatu 13', source: 'https://www.turku.fi/en/pharmacy-museum-and-qwensel-house' },
  'samppalinna-outdoor-pool': { kind: 'swim', address: 'Volter Kilven katu 2' },
  'turku-sports-park': { kind: 'outdoors', address: 'Paavo Nurmen puistotie' },
  'puolala-park': { kind: 'outdoors', address: 'Puolalanmäki · Aurakatu' },
  'turku-art-museum': { kind: 'museum', address: 'Aurakatu 26', source: 'https://turuntaidemuseo.fi/en/tickets-and-opening-hours', hours: ['Tue–Fri 11:00–19:00, Sat–Sun 11:00–17:00', 'Ti–pe 11–19, la–su 11–17', 'Tis–fre 11–19, lör–sön 11–17', '周二至周五 11:00–19:00，周六及周日 11:00–17:00'], fee: ['Adults €15, concessions €8, under 16 free', 'Aikuiset 15 €, alennusryhmät 8 €, alle 16-vuotiaat ilmaiseksi', 'Vuxna 15 €, rabattgrupper 8 €, under 16 gratis', '成人 €15，优惠票 €8，16 岁以下免费'] },
  'aura-river-tree-avenue': { kind: 'outdoors', address: 'Tuomiokirkkosilta · Aurajoki' },
  'fori-river-ferry': { kind: 'crossing', address: 'Tervahovinkatu ↔ Wechterinkuja', source: 'https://www.turku.fi/liikenne-kadut-ja-kunnossapito/aurajokilautta-fori', hours: ['Summer 06:15–23:00, winter 06:15–21:00', 'Kesällä 6.15–23, talvella 6.15–21', 'Sommar 06.15–23.00, vinter 06.15–21.00', '夏季 06:15–23:00，冬季 06:15–21:00'] },
  'kakola-funicular': { kind: 'crossing', address: 'Linnankatu 55b', hours: ['Weekdays 04:30–01:00, weekends 05:00–00:00', 'Arkisin 4.30–1.00, viikonloppuisin 5.00–24.00', 'Vardagar 04.30–01.00, helger 05.00–24.00', '工作日 04:30–次日 01:00，周末 05:00–24:00'] },
  'turku-castle': { kind: 'museum', address: 'Linnankatu 80', source: 'https://turunlinna.fi/en/home-page/',
    hours: ['Through 31 Dec 2026: Tue–Sun 10:00–17:00. Last entry 30 min before closing.', '31.12.2026 asti ti–su 10–17. Viimeinen sisäänpääsy 30 min ennen sulkemista.', 'Till 31 dec 2026 tis–sön 10–17. Sista insläpp 30 min före stängning.', '截至 2026 年 12 月 31 日，周二至周日 10:00–17:00，闭馆前 30 分钟停止入场。'],
    fee: ['Adults €18, ages 7–15 €8, concessions €9', 'Aikuiset 18 €, 7–15-vuotiaat 8 €, alennusryhmät 9 €', 'Vuxna 18 €, 7–15 år 8 €, rabattgrupper 9 €', '成人 €18，7–15 岁 €8，优惠票 €9'] },
  'forum-marinum': { kind: 'museum', address: 'Linnankatu 72' },
  'st-michaels-church': { kind: 'church', address: 'Puistokatu 16' },
  'st-martins-church': { kind: 'church', address: 'Huovinkatu 9' },
};

const hoursByKind: Record<Kind, Localized> = {
  outdoors: ['Public outdoor access', 'Julkinen ulkoalue', 'Offentligt utomhusområde', '公共户外区域可步行进入'],
  museum: ['Museum calendar and holiday hours', 'Museon kalenteri ja poikkeusaukiolo', 'Museets kalender och helgöppet', '馆方日历与节假日开放安排'],
  swim: ['Summer season · see pool timetable', 'Kesäkausi · katso uimala-aikataulu', 'Sommarsäsong · se badets öppettider', '夏季开放 · 查看泳池时刻表'],
  play: ['Outdoor play and scheduled activities', 'Ulkoleikit ja ohjelma-aikataulut', 'Utomhuslek och schemalagt program', '户外游乐与定时活动'],
  event: ['Access during booked sessions and events', 'Sisäänpääsy varatuilla vuoroilla ja tapahtumissa', 'Tillträde vid bokade pass och evenemang', '按预订时段或赛事安排入场'],
  rail: ['See station hours and train departures', 'Katso aseman aukiolo ja junalähdöt', 'Se stationens öppettider och tågavgångar', '查看车站开放时间和列车时刻'],
  church: ['See church visiting hours and service calendar', 'Katso kirkon vierailuajat ja jumalanpalvelukset', 'Se kyrkans besökstider och gudstjänster', '查看教堂参观时间及礼拜日历'],
  library: ['See library hours', 'Katso kirjaston aukiolo', 'Se bibliotekets öppettider', '查看图书馆开放时间'],
  market: ['See market hall and stall hours', 'Katso hallin ja myyntipisteiden aukiolo', 'Se hallens och försäljarnas öppettider', '查看市场大厅及商户营业时间'],
  crossing: ['Runs to a service timetable', 'Liikennöi aikataulun mukaan', 'Trafikerar enligt tidtabell', '按运营时刻表运行'],
};

const free: Localized = ['Free', 'Maksuton', 'Gratis', '免费'];
const feeByKind: Record<Kind, Localized> = {
  outdoors: free,
  museum: ['Exhibition admission · see museum prices', 'Näyttelylippu · katso museon hinnasto', 'Utställningsbiljett · se museets prislista', '展览凭票入场 · 查看馆方票价'],
  swim: ['Paid swimming admission', 'Maksullinen uinti', 'Badentré mot avgift', '游泳入场需购票'],
  play: ['Free outdoor play · activity fees vary', 'Ulkoleikki maksuton · ohjelmamaksut vaihtelevat', 'Gratis utomhuslek · programavgifter varierar', '户外游乐免费 · 活动按项目收费'],
  event: ['See match tickets or session fees', 'Katso otteluliput tai vuoromaksut', 'Se matchbiljetter eller passavgifter', '赛事门票或场地费用按活动查询'],
  rail: ['Buy a train ticket before travel', 'Osta junalippu ennen matkaa', 'Köp tågbiljett före resan', '搭乘列车需购票'],
  church: ['See the organiser for concert tickets', 'Tarkista konserttiliput järjestäjältä', 'Se arrangörens konsertbiljetter', '音乐会门票请查主办方'],
  library: free,
  market: ['Free entry · pay for purchases', 'Vapaa pääsy · ostokset maksetaan erikseen', 'Fri entré · betala för inköpen', '免费入场 · 购物另付'],
  crossing: free,
};

const languages = { en: 0, fi: 1, sv: 2, zh: 3 } as const;

export function getNearbyVisit(slug: string, locale: Locale) {
  const visit = visits[slug];
  const index = languages[locale];
  return {
    address: visit.address,
    stop: stops[slug][index],
    kind: kinds[visit.kind][index],
    hours: (visit.hours ?? hoursByKind[visit.kind])[index],
    fee: (visit.fee ?? feeByKind[visit.kind])[index],
    source: visit.source,
  };
}

export const visitLabels = {
  en: {
    timingQuestion: 'When can I visit?', startQuestion: 'Where should I start once I arrive?', photoQuestion: 'Where is a good photo spot?',
    explore: 'Explore', highlights: 'What to see', facts: 'At a glance', type: 'Type', address: 'Address',
    hours: 'Opening hours', tickets: 'Admission', transport: 'Getting there', character: 'History and character',
    route: 'Suggested route', notes: 'Before you go', stay: 'Where to stay', reviews: 'Visitor reviews',
    mapReviews: 'Read ratings and recent reviews on Google Maps', routeStart: 'Start at Kupittaa Park and follow the walking route to',
    next: 'Continue to', ticketQuestion: 'How much does it cost to visit?',
    lodging: ['Choose Kupittaa for an early train or a sports event.', 'Choose the Cathedral Quarter or the east bank for evening walks in the old town.', 'Stay near Market Square for food, buses and an easy walk back.', 'Choose the lower Aura riverfront for a waterfront stay, or Market Square for more bus connections.'],
  },
  fi: {
    timingQuestion: 'Milloin kohteessa voi käydä?', startQuestion: 'Mistä kierros kannattaa aloittaa?', photoQuestion: 'Mistä saa hyvän kuvan?',
    explore: 'Tutustu kohteeseen', highlights: 'Mitä nähdä', facts: 'Perustiedot', type: 'Kohdetyyppi', address: 'Osoite',
    hours: 'Aukioloajat', tickets: 'Pääsymaksut', transport: 'Saapuminen', character: 'Historia ja erityispiirteet',
    route: 'Ehdotettu reitti', notes: 'Hyvä tietää', stay: 'Missä yöpyä', reviews: 'Kävijöiden arviot',
    mapReviews: 'Lue arvosanat ja tuoreimmat arviot Google Mapsissa', routeStart: 'Aloita Kupittaanpuistosta ja seuraa kävelyreittiä kohteeseen',
    next: 'Jatka kohteeseen', ticketQuestion: 'Mitä käynti maksaa?',
    lodging: ['Valitse Kupittaa, kun olet lähdössä aikaisella junalla tai menossa urheilutapahtumaan.', 'Yövy tuomiokirkon ympäristössä tai itärannalla, jos haluat iltakävelylle vanhaan kaupunkiin.', 'Kauppatorin lähellä ravintolat, bussit ja majoitus ovat kävelyetäisyydellä.', 'Valitse Aurajoen alajuoksu jokimaisemien vuoksi tai Kauppatori hyvien bussiyhteyksien takia.'],
  },
  sv: {
    timingQuestion: 'När kan jag besöka platsen?', startQuestion: 'Var ska jag börja när jag kommer fram?', photoQuestion: 'Var kan jag ta en bra bild?',
    explore: 'Upptäck platsen', highlights: 'Sevärdheter', facts: 'Grunduppgifter', type: 'Typ', address: 'Adress',
    hours: 'Öppettider', tickets: 'Inträde', transport: 'Ta dig hit', character: 'Historia och särdrag',
    route: 'Förslag på rutt', notes: 'Bra att veta', stay: 'Var du kan bo', reviews: 'Besöksrecensioner',
    mapReviews: 'Läs betyg och färska recensioner på Google Maps', routeStart: 'Börja i Kuppisparken och följ gångvägen till',
    next: 'Fortsätt till', ticketQuestion: 'Vad kostar besöket?',
    lodging: ['Välj Kuppis för tidiga tåg eller idrottsevenemang.', 'Bo vid domkyrkan eller på östra åstranden för en kvällspromenad i gamla stan.', 'Nära Salutorget har du gångavstånd till restauranger, bussar och boende.', 'Välj nedre Aura å för åutsikt eller Salutorget för fler bussförbindelser.'],
  },
  zh: {
    timingQuestion: '什么时间可以去？', startQuestion: '到了以后从哪里开始逛？', photoQuestion: '在哪个位置拍照比较好？',
    explore: '探索景点', highlights: '景区特色', facts: '基础信息', type: '类型', address: '地址',
    hours: '开放时间', tickets: '门票价格', transport: '交通方式', character: '发现魅力',
    route: '游览路线', notes: '游览须知', stay: '住宿建议', reviews: '游客评价',
    mapReviews: '在 Google 地图查看评分与近期游客评价', routeStart: '从库皮塔公园出发，沿步行路线前往',
    next: '下一站', ticketQuestion: '游览需要多少钱？',
    lodging: ['赶早班火车或看球赛，住库皮塔一带，往返车站和体育场更省脚程。', '住主教座堂街区或奥拉河东岸，傍晚吃过饭还能沿旧城街巷散步。', '住集市广场附近，白天搭公交，晚上逛完市场和河岸可以步行回住处。', '想在河边散步就住奥拉河下游一带；行程以公交为主，住集市广场附近更方便。'],
  },
} satisfies Record<Locale, Record<string, string | string[]>>;

const stops: Record<string, Localized> = {
  'kupittaa-spring': ['Circle the pavilion on the park paths and count its eight sides from the field edge.', 'Kierrä paviljonki puistopolkuja ja laske sen kahdeksan sivua kentän laidalta.', 'Runda paviljongen på parkstigarna och räkna de åtta sidorna från fältets kant.', '沿公园步道绕到场地边，从不同角度看八角亭的轮廓。'],
  'kupittaa-bird-pond': ['Follow the fence between the two enclosures and match the birds to the signs.', 'Seuraa aitaa tarhojen välillä ja tunnista linnut aitaopasteista.', 'Följ staketet mellan hägnen och identifiera fåglarna med hjälp av skyltarna.', '沿围栏走过两处饲养区，对照标牌认鸟，也看看羊圈。'],
  'kupittaa-outdoor-pool': ['Start at the pool entrance, pick the right pool for your group, then walk past the spring pavilion on your way out.', 'Aloita uimalan portilta, valitse seurueelle sopiva allas ja poikkea palatessa lähdepaviljongille.', 'Börja vid badets entré, välj bassäng för sällskapet och gå förbi källpaviljongen på vägen ut.', '从泳池入口进场，按同行者的泳技选池，出来后顺路看泉亭。'],
  'kupittaa-adventure-park': ['Let children choose an outdoor play area first, then fit a workshop or show around their playtime.', 'Anna lasten valita ensin ulkoleikkipaikka ja sovita työpaja tai esitys leikkihetkeen.', 'Låt barnen välja lekplats utomhus först och lägg sedan in en verkstad eller föreställning.', '先让孩子选户外游乐区，再按活动时间安排手作或演出。'],
  'kupittaa-ball-game-hall': ['Look for the spectator entrance and take a seat before warm-ups to see how the court is set up.', 'Etsi katsomon sisäänkäynti ja istu alas ennen lämmittelyä, jotta näet kentän asettelun.', 'Hitta publikentrén och slå dig ner före uppvärmningen för att se planens uppställning.', '找观众入口，趁热身前入座，看看当天的看台和场地怎么布置。'],
  'kupittaa-station': ['Read the departures board at street level and follow the platform signs down from the station.', 'Katso lähtötaulua katutasossa ja seuraa laituriviittoja alas asemalta.', 'Läs avgångstavlan i gatuplanet och följ skyltarna ner till perrongen.', '在街面层先看出发屏，再按站台编号下行。'],
  'veritas-stadion': ['Find the gate on your match ticket and give yourself time to watch warm-ups from the stand.', 'Etsi ottelulipun portti ja varaa aikaa lämmittelyn seuraamiseen katsomosta.', 'Hitta porten på matchbiljetten och ta dig till läktaren i tid för uppvärmningen.', '按球票找入口，留些时间在看台看赛前热身。'],
  'vartiovuori-park': ['Climb to the observatory, then follow the hillside paths to see the exposed rock and trees.', 'Nouse observatoriolle ja seuraa rinnereittejä kallioiden ja puiden lomassa.', 'Gå upp till observatoriet och följ stigarna bland berghällarna och träden.', '先爬到天文台，再沿山坡步道走一段，看裸露岩面和树木。'],
  luostarinmaki: ['Move slowly from the lanes into the courtyards and compare the workshops with the small living rooms.', 'Kulje kujilta pihoille ja vertaa verstaita pieniin asuinhuoneisiin.', 'Gå från gränderna in på gårdarna och jämför verkstäderna med de små bostadsrummen.', '从小巷走进院子，留意作坊和住家的空间差别。'],
  'turku-cathedral': ['Look back at the tower from Cathedral Bridge, then follow the public river path towards Old Great Square.', 'Katso tornia Tuomiokirkkosillalta ja jatka yleistä jokireittiä Vanhalle Suurtorille.', 'Se tornet från Domkyrkobron och följ den offentliga åpromenaden mot Gamla Stortorget.', '在主教座堂桥回望塔楼，再沿公共河岸走向旧大广场。'],
  'old-great-square': ['Cross the paving towards the Brinkkala balcony, then head back to the river for a wider view.', 'Kulje kiveyksen yli Brinkkalan parvekkeelle päin ja palaa jokirantaan katsomaan kokonaisuutta.', 'Korsa stenläggningen mot Brinkalas balkong och återvänd till åstranden för en bredare vy.', '穿过石铺广场看布林卡拉阳台，再回到河岸看建筑群全景。'],
  'sibelius-museum': ['Tour the instrument displays first. If you came for a concert, leave time to find the entrance to the hall.', 'Tutustu ensin soittimiin. Jos tulit konserttiin, varaa aikaa salin sisäänkäynnin löytämiseen.', 'Börja med instrumenten. Om du ska på konsert, ge dig tid att hitta ingången till salen.', '先看乐器陈列。参加音乐会的话，再留点时间找演奏厅入口。'],
  'ett-hem-museum': ['Enter through the courtyard and look from room to room at how the furniture and objects are arranged.', 'Saavu pihan kautta ja katso huone kerrallaan, miten kalusteet ja esineet on aseteltu.', 'Gå in via gården och se rum för rum hur möblerna och föremålen står.', '从院子进入，一间间看家具与摆件如何布置。'],
  'aboa-vetus-ars-nova': ['Go down to the excavated cellars before heading back upstairs for the contemporary galleries.', 'Käy ensin esiin kaivetuissa kellareissa ja palaa sitten nykytaiteen näyttelyihin.', 'Börja i de utgrävda källarna och gå sedan upp till samtidskonsten.', '先下到发掘出的旧城地窖，再回楼上逛当代艺术展。'],
  'turku-main-library': ['Cross the courtyard between the two library buildings and pause at a reading area.', 'Kulje kirjastotalojen välisen pihan poikki ja pysähdy lukutilaan.', 'Korsa gården mellan bibliotekshusen och gör en paus vid en läsplats.', '穿过新旧馆舍之间的院子，到阅览区歇一会儿。'],
  'turku-market-hall': ['Walk one aisle before picking a counter for lunch, then return along the other aisle to see more stalls.', 'Kulje ensin toinen käytävä, valitse lounaspaikka ja palaa toista käytävää pitkin.', 'Gå längs en gång före lunch och ta den andra tillbaka för att se fler försäljare.', '先沿一条过道逛一遍再挑午餐摊，回程走另一条过道看更多店家。'],
  'turku-market-square': ['Walk across the open square to see which stalls are trading, then choose a side street towards the river.', 'Kulje torin poikki katsomaan myyntipisteet ja jatka sivukatua kohti jokea.', 'Korsa det öppna torget för att se vilka stånd som håller öppet och ta sedan en sidogata mot ån.', '先穿过广场看看当天开档的摊位，再选一条侧街走向河岸。'],
  'turku-biological-museum': ['Work through the habitat displays, looking for the animals partly hidden among the plants.', 'Kierrä luontonäyttelyt ja etsi kasvillisuuden sekaan piiloutuneet eläimet.', 'Gå igenom naturmiljöerna och leta efter djuren som gömmer sig bland växterna.', '按展柜顺序看不同生境，找找那些藏在植物间的动物。'],
  'pharmacy-museum': ['Start with the pharmacy counter and its drawers, then step into the furnished rooms of Qwensel House.', 'Aloita apteekin tiskiltä ja laatikostoista ja jatka Qwenselin talon sisustettuihin huoneisiin.', 'Börja vid apoteksdisken och lådorna och fortsätt till Qwensels möblerade rum.', '先看老药房的柜台和抽屉，再走进陈设完整的昆塞尔故居。'],
  'samppalinna-outdoor-pool': ['Take the short climb to the entrance and choose between the lap lanes and the children’s pool.', 'Nouse lyhyt mäki sisäänkäynnille ja valitse kuntouintirata tai lastenallas.', 'Gå uppför den korta backen till entrén och välj motionsbana eller barnbassäng.', '走一小段上坡到入口，按同行需求选长泳道或儿童池。'],
  'turku-sports-park': ['Follow the wooded loop and take a short look at the open grounds from the path.', 'Seuraa metsäistä lenkkiä ja katso avoimia kenttiä reitiltä.', 'Följ slingan genom träden och titta ut över planerna från gångvägen.', '先走林间环线，再从步道旁看看开阔的运动场。'],
  'puolala-park': ['Climb Aurakatu towards the art museum and loop through the park around the hilltop.', 'Nouse Aurakatua taidemuseolle ja kierrä puistopolku mäen laella.', 'Gå uppför Auragatan mot konstmuseet och ta en runda genom parken på höjden.', '沿 Aurakatu 上坡到美术馆，再绕山顶的公园步道走一圈。'],
  'turku-art-museum': ['Take in the granite frontage on the way up, then choose a gallery to start with from the exhibition programme.', 'Katso graniittijulkisivua noustessasi ja valitse näyttelyohjelmasta ensimmäinen sali.', 'Se granitfasaden på vägen upp och välj sedan en första sal ur utställningsprogrammet.', '上坡时先看花岗岩正立面，进馆后按展览表选一个展厅慢慢看。'],
  'aura-river-tree-avenue': ['Start at Cathedral Bridge and follow the shaded bank, stopping wherever the trees open a view of the water.', 'Aloita Tuomiokirkkosillalta ja seuraa varjoisaa rantaa pysähtyen, kun puiden välistä näkyy joki.', 'Börja vid Domkyrkobron och följ den skuggiga stranden tills träden öppnar en vy över vattnet.', '从主教座堂桥沿树荫步道走，遇到树冠间露出的河景就停一停。'],
  'fori-river-ferry': ['Wait at either landing, cross on Föri and walk back along the opposite bank.', 'Odota jommallakummalla laiturilla, ylitä joki Förillä ja kävele toista rantaa takaisin.', 'Vänta vid någon av bryggorna, ta Föri över och gå tillbaka längs andra stranden.', '任选一侧码头上船，渡河后沿对岸步道走回去。'],
  'kakola-funicular': ['Board at Linnankatu, look back downhill at the upper station and explore the streets around Kakolanmäki.', 'Nouse kyytiin Linnankadulta, katso yläasemalta rinnettä alas ja tutustu Kakolanmäen katuihin.', 'Ta vagnen från Slottsgatan, se nerför backen vid övre stationen och gå runt på Kakolabacken.', '从 Linnankatu 搭乘斜坡电梯，到上站回望坡道，再逛卡科拉山街区。'],
  'turku-castle': ['Cross the courtyard and allow more time for the castle rooms than for the exterior walk.', 'Kulje pihan poikki ja varaa linnan huoneisiin enemmän aikaa kuin ulkokierrokseen.', 'Korsa borggården och ge rummen i slottet mer tid än promenaden utanför.', '穿过城堡庭院。外观走一圈很快，室内不同年代的厅室值得多留时间。'],
  'forum-marinum': ['Walk the quay to compare the ship profiles, then choose a museum exhibition or a ship visit.', 'Vertaa aluksia laiturilta ja valitse sitten näyttely tai käynti museolaivalla.', 'Jämför fartygen från kajen och välj sedan en utställning eller ett fartygsbesök.', '先在码头比较几艘船的轮廓，再选一个馆内展览或登船项目。'],
  'st-michaels-church': ['Stand back in Mannerheim Park for the full tower view, then approach the entrance from Puistokatu.', 'Katso koko tornia Mannerheiminpuistosta ja lähesty sisäänkäyntiä Puistokadulta.', 'Se hela tornet från Mannerheimsparken och närma dig entrén från Parkgatan.', '先退到曼纳海姆公园看完整塔楼，再从 Puistokatu 走向入口。'],
  'st-martins-church': ['Walk the public street around the church to see how its simple walls meet the hillside.', 'Kierrä kirkkoa yleisiä katuja pitkin ja katso, miten pelkistetyt seinät liittyvät rinteeseen.', 'Följ de offentliga gatorna runt kyrkan och se hur de enkla murarna möter sluttningen.', '沿公共街道绕教堂走一段，看简洁的墙面怎样接上山坡。'],
};
