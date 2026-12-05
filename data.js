// Каталог магазина Bafuri_yunitto_aktobe
window.SHOP = {
  storeName: "Bafuri_yunitto_aktobe",
  whatsapp: "77079287575",
  instagram: "https://www.instagram.com/bafuri_yunitto_aktobe/",
  instagramHandle: "@bafuri_yunitto_aktobe",
  gisUrl: "https://2gis.kz/aktobe/geo/70000001118228182",
  pickup: {
    ru: "г. Актобе, р-н Астана, квартал Авиатор, 1к/1 (Авиагородок)",
    kk: "Ақтөбе қ., Астана ауд., Авиатор орамы, 1к/1 (Авиақалашық)",
  },
  brands: {
    bafuri: "Bafuri",
    yunitto: "Yunitto",
    tokitoki: "Toki Toki",
  },
  cats: {
    laundry: { ru: "Стирка", kk: "Кір жуу" },
    home: { ru: "Для дома и посуды", kk: "Үй және ыдыс" },
    oral: { ru: "Полость рта", kk: "Ауыз қуысы" },
    cotton: { ru: "Вата и салфетки", kk: "Мақта және майлық" },
    body: { ru: "Уход за телом", kk: "Дене күтімі" },
    hygiene: { ru: "Женская гигиена", kk: "Әйелдер гигиенасы" },
    paper: { ru: "Туалетная бумага", kk: "Дәретхана қағазы" },
    baby: { ru: "Подгузники и уход", kk: "Жөргектер мен күтім" },
    sweets: { ru: "Сладости", kk: "Тәттілер" },
  },
  products: [
    // Стирка
    { id: 1, brand: "yunitto", cat: "laundry", price: 1800, badge: "2,8 кг", img: "img/yunitto-powder-pink.jpg", name: { ru: "Стиральный порошок Yunitto Color (цветочный), 2,8 кг", kk: "Yunitto Color кір жуу ұнтағы (гүлді), 2,8 кг" }, desc: { ru: "Бесфосфатный порошок для цветного белья: глубоко отстирывает сложные пятна, сохраняет яркость ткани и дарит нежный цветочный аромат.", kk: "Түрлі-түсті киімге арналған фосфатсыз ұнтақ: күрделі дақтарды кетіреді, мата түсін сақтайды және нәзік гүл иісін береді." } },
    { id: 2, brand: "yunitto", cat: "laundry", price: 1800, badge: "2,8 кг", img: "img/yunitto-powder-blue.jpg", name: { ru: "Стиральный порошок Yunitto Color (горный воздух), 2,8 кг", kk: "Yunitto Color кір жуу ұнтағы (тау ауасы), 2,8 кг" }, desc: { ru: "Универсальный бесфосфатный порошок с ароматом морозной свежести. Полностью выполаскивается, защищает стиральную машину от накипи.", kk: "Тау ауасы хош иісті фосфатсыз әмбебап ұнтақ. Толық шайылады, кір жуғыш машинаны қақтан қорғайды." } },
    { id: 47, brand: "yunitto", cat: "laundry", price: 600, badge: "800 г", img: "img/yunitto-powder-800-pink.jpg", name: { ru: "Стиральный порошок Yunitto Color (цветочный), 800 г", kk: "Yunitto Color кір жуу ұнтағы (гүлді), 800 г" }, desc: { ru: "Удобная компактная пачка 800 г: 0% фосфатов и хлорного отбеливателя, бережно очищает цветные и светлые ткани.", kk: "Ыңғайлы 800 г шағын қаптама: 0% фосфат пен хлор, түрлі-түсті және ашық маталарды ұқыпты тазартады." } },
    { id: 58, brand: "yunitto", cat: "laundry", price: 600, badge: "800 г", img: "img/yunitto-powder-800-blue.jpg", name: { ru: "Стиральный порошок Yunitto (горный воздух), 800 г", kk: "Yunitto кір жуу ұнтағы (тау ауасы), 800 г" }, desc: { ru: "Компактный формат 800 г с активным кислородом для повседневной стирки, оставляет ощущение чистоты и свежести.", kk: "Күнделікті жууға арналған 800 г ықшам формат, белсенді оттегімен терең тазартады." } },
    { id: 48, brand: "yunitto", cat: "laundry", price: 4000, badge: "6 кг", img: "img/yunitto-powder-6kg-pink.jpg", name: { ru: "Стиральный порошок Yunitto Color (большая пачка), 6 кг", kk: "Yunitto Color кір жуу ұнтағы (үлкен қаптама), 6 кг" }, desc: { ru: "Семейная экономичная упаковка 6 кг — хватает на десятки стирок, бережно ухаживает за цветными тканями без фосфатов.", kk: "Отбасылық үнемді 6 кг қаптама — ондаған рет жууға жетеді, мата түсін фосфатсыз қорғайды." } },
    { id: 3, brand: "bafuri", cat: "laundry", price: 1700, badge: "Гель · 4 л", img: "img/bafuri-gel-amber-4l.jpg", name: { ru: "Парфюмированный гель Bafuri «Амбер и Тимьян», 4 л", kk: "Bafuri «Амбер және Тимьян» иісті гелі, 4 л" }, desc: { ru: "Густой концентрированный гель 4 л (до 80 стирок): бережный уход без выцветания, мягкость волокон и благородный шлейф амбры и тимьяна.", kk: "Қою концентрацияланған 4 л гель (80 жууға дейін): түсін жоғалтпайды, матаны жұмсартады және амбра мен тимьян иісін қалдырады." } },
    { id: 88, brand: "bafuri", cat: "laundry", price: 1700, badge: "Гель · 4 л", img: "img/bafuri-gel-petals-4l.jpg", name: { ru: "Парфюмированный гель Bafuri «Лепестки Любви», 4 л", kk: "Bafuri «Махаббат жапырақтары» иісті гелі, 4 л" }, desc: { ru: "Парфюмированный жидкий порошок 4 л для белого и цветного белья. Эффективен даже в прохладной воде (от 30 °C), оставляет цветочный шлейф.", kk: "Ақ және түрлі-түсті кірге арналған 4 л сұйық ұнтақ. Салқын суда да (30 °C-тан) тиімді, нәзік гүл хош иісін береді." } },
    { id: 89, brand: "bafuri", cat: "laundry", price: 1700, badge: "Гель · 4 л", img: "img/bafuri-gel-tokyo-4l.jpg", name: { ru: "Парфюмированный гель Bafuri «Тайна Токио», 4 л", kk: "Bafuri «Токио құпиясы» иісті гелі, 4 л" }, desc: { ru: "Большая канистра 4 л с формулой глубокой очистки: полностью вымывается из ткани, предотвращает катышки и дарит свежесть сакуры.", kk: "Терең тазарту формуласы бар 4 л үлкен канистр: матадан толық шайылады, түйіршіктенуден қорғайды және сакура балғындығын береді." } },
    { id: 4, brand: "bafuri", cat: "laundry", price: 1150, badge: "4 в 1 · 36 шт", img: "img/bafuri-caps-petals.jpg", name: { ru: "Капсулы для стирки Bafuri «Лепестки Любви», 36 шт", kk: "Bafuri «Махаббат жапырақтары» капсулалары, 36 дана" }, desc: { ru: "Концентрированные 4-камерные капсулы (1 капсула = до 5 кг белья): пятновыводитель + защита цвета + кондиционер-ополаскиватель в одной подушечке.", kk: "4-камералы концентрат капсулалар (1 капсула = 5 кг дейін кір): дақ кетіргіш + түс қорғау + жұмсартқыш кондиционер бір капсулада." } },
    { id: 90, brand: "bafuri", cat: "laundry", price: 1150, badge: "4 в 1 · 36 шт", img: "img/bafuri-caps-tokyo.jpg", name: { ru: "Капсулы для стирки Bafuri «Тайна Токио», 36 шт", kk: "Bafuri «Токио құпиясы» капсулалары, 36 дана" }, desc: { ru: "Быстрорастворимая японская оболочка без разводов на тёмном и цветном белье. Глубокая очистка, антистатический эффект и свежий аромат Токио.", kk: "Қара және түрлі-түсті киімде із қалдырмай тез еритін жапондық қабықша. Терең тазарту, антистатик және балғын иіс." } },
    { id: 91, brand: "bafuri", cat: "laundry", price: 1150, badge: "4 в 1 · 36 шт", img: "img/bafuri-caps-amber.jpg", name: { ru: "Капсулы для стирки Bafuri «Глубокое очищение», 36 шт", kk: "Bafuri «Терең тазарту» капсулалары, 36 дана" }, desc: { ru: "Усиленная формула 4 в 1 для сложных загрязнений и повседневной стирки: смягчает воду, защищает волокна и надолго сохраняет чистоту.", kk: "Күрделі дақтар мен күнделікті жууға арналған күшейтілген 4-і-1 формула: суды жұмсартады, мата талшықтарын сақтайды." } },

    // Для дома и посуды
    { id: 5, brand: "yunitto", cat: "home", price: 1050, badge: "1,5 кг", img: "img/yunitto-dishgel-1500.jpg", name: { ru: "Гель для мытья посуды Yunitto, 1,5 кг", kk: "Yunitto ыдыс жуу гелі, 1,5 кг" } },
    { id: 6, brand: "yunitto", cat: "home", price: 650, badge: "900 г", img: "img/yunitto-dishgel-900.jpg", name: { ru: "Гель для мытья посуды Yunitto, 900 г", kk: "Yunitto ыдыс жуу гелі, 900 г" } },
    { id: 29, brand: "yunitto", cat: "home", price: 4000, badge: "5 кг", img: "img/yunitto-dishgel-5kg.jpg", name: { ru: "Гель для мытья посуды Yunitto (канистра), 5 кг", kk: "Yunitto ыдыс жуу гелі (канистр), 5 кг" } },
    { id: 30, brand: "yunitto", cat: "home", price: 16500, badge: "20 кг", img: "img/yunitto-dishgel-20kg.jpg", name: { ru: "Гель для мытья посуды Yunitto (профи), 20 кг", kk: "Yunitto ыдыс жуу гелі (профи), 20 кг" } },
    { id: 7, brand: "bafuri", cat: "home", price: 900, badge: "1,5 л", img: "img/bafuri-dishgel-clean.jpg", name: { ru: "Средство для мытья посуды Bafuri с дозатором, 1,5 л", kk: "Дозаторы бар Bafuri ыдыс жуу сұйықтығы, 1,5 л" } },
    { id: 49, brand: "yunitto", cat: "home", price: 1700, badge: "Хит", img: "img/yunitto-super-brush.jpg", name: { ru: "Набор для уборки Yunitto Super Brush (щётка + 4 губки)", kk: "Yunitto Super Brush жиынтығы (щетка + 4 губка)" } },
    { id: 50, brand: "yunitto", cat: "home", price: 1500, badge: "Набор", img: "img/yunitto-brush-sponges.jpg", name: { ru: "Щётка с дозатором и набором губок Yunitto", kk: "Дозаторы және губкалары бар Yunitto щеткасы" } },
    { id: 32, brand: "yunitto", cat: "home", price: 300, badge: "4 шт", img: "img/yunitto-sponges-4.jpg", name: { ru: "Губки для посуды Yunitto, 4 шт", kk: "Yunitto ыдыс жуатын губкалары, 4 дана" } },
    { id: 33, brand: "yunitto", cat: "home", price: 260, badge: "3 шт", img: "img/yunitto-sponges-3.jpg", name: { ru: "Губки для посуды Yunitto, 3 шт", kk: "Yunitto ыдыс жуатын губкалары, 3 дана" } },
    { id: 35, brand: "yunitto", cat: "home", price: 110, badge: "1 шт", img: "img/yunitto-scourer.jpg", name: { ru: "Металлическая мочалка Yunitto", kk: "Yunitto металл мочалкасы" } },
    { id: 52, brand: "yunitto", cat: "home", price: 220, badge: "Упаковка", img: "img/yunitto-scourer-pack.jpg", name: { ru: "Металлические мочалки Yunitto (набор)", kk: "Yunitto металл мочалкалары (жиынтық)" } },

    // Полость рта
    { id: 92, brand: "yunitto", cat: "oral", price: 260, badge: "50 мл", img: "img/yunitto-paste-mint-new.jpg", name: { ru: "Зубная паста Yunitto Cool Mint, 50 мл", kk: "Yunitto Cool Mint тіс пастасы, 50 мл" }, desc: { ru: "Освежающая зубная паста с мятой и антимикробным пептидом: свежее дыхание и защита дёсен. Объём 50 мл.", kk: "Жалбыз және антимикробты пептиді бар балғын тіс пастасы: таза тыныс пен қызыл иектің қорғанысы. Көлемі 50 мл." } },
    { id: 93, brand: "yunitto", cat: "oral", price: 440, badge: "100 мл", img: "img/yunitto-paste-mint-new.jpg", name: { ru: "Зубная паста Yunitto Cool Mint, 100 мл", kk: "Yunitto Cool Mint тіс пастасы, 100 мл" }, desc: { ru: "Освежающая зубная паста с мятой и антимикробным пептидом: свежее дыхание и защита дёсен. Объём 100 мл.", kk: "Жалбыз және антимикробты пептиді бар балғын тіс пастасы: таза тыныс пен қызыл иектің қорғанысы. Көлемі 100 мл." } },
    { id: 94, brand: "yunitto", cat: "oral", price: 580, badge: "150 мл", img: "img/yunitto-paste-mint-new.jpg", name: { ru: "Зубная паста Yunitto Cool Mint, 150 мл", kk: "Yunitto Cool Mint тіс пастасы, 150 мл" }, desc: { ru: "Освежающая зубная паста с мятой и антимикробным пептидом: свежее дыхание и защита дёсен. Объём 150 мл.", kk: "Жалбыз және антимикробты пептиді бар балғын тіс пастасы: таза тыныс пен қызыл иектің қорғанысы. Көлемі 150 мл." } },
    { id: 95, brand: "yunitto", cat: "oral", price: 260, badge: "50 мл", img: "img/yunitto-paste-whitening-new.jpg", name: { ru: "Зубная паста Yunitto Extreme Whitening, 50 мл", kk: "Yunitto Extreme Whitening тіс пастасы, 50 мл" }, desc: { ru: "Отбеливающая зубная паста с активным пептидом: бережное отбеливание за 14 дней и свежесть на 24 часа. Объём 50 мл.", kk: "Белсенді пептидті ағартатын тіс пастасы: 14 күнде нәзік ағарту және 24 сағат балғындық. Көлемі 50 мл." } },
    { id: 96, brand: "yunitto", cat: "oral", price: 440, badge: "100 мл", img: "img/yunitto-paste-whitening-new.jpg", name: { ru: "Зубная паста Yunitto Extreme Whitening, 100 мл", kk: "Yunitto Extreme Whitening тіс пастасы, 100 мл" }, desc: { ru: "Отбеливающая зубная паста с активным пептидом: бережное отбеливание за 14 дней и свежесть на 24 часа. Объём 100 мл.", kk: "Белсенді пептидті ағартатын тіс пастасы: 14 күнде нәзік ағарту және 24 сағат балғындық. Көлемі 100 мл." } },
    { id: 97, brand: "yunitto", cat: "oral", price: 580, badge: "150 мл", img: "img/yunitto-paste-whitening-new.jpg", name: { ru: "Зубная паста Yunitto Extreme Whitening, 150 мл", kk: "Yunitto Extreme Whitening тіс пастасы, 150 мл" }, desc: { ru: "Отбеливающая зубная паста с активным пептидом: бережное отбеливание за 14 дней и свежесть на 24 часа. Объём 150 мл.", kk: "Белсенді пептидті ағартатын тіс пастасы: 14 күнде нәзік ағарту және 24 сағат балғындық. Көлемі 150 мл." } },
    { id: 13, brand: "yunitto", cat: "oral", price: 330, badge: "Детская", img: "img/yunitto-paste-kids.jpg", name: { ru: "Детская зубная паста Yunitto", kk: "Yunitto балалар тіс пастасы" } },
    { id: 14, brand: "yunitto", cat: "oral", price: 100, badge: "1 шт", img: "img/yunitto-brush-100.jpg", name: { ru: "Зубная щётка Yunitto классическая, 1 шт", kk: "Yunitto классикалық тіс щеткасы, 1 дана" } },
    { id: 62, brand: "yunitto", cat: "oral", price: 160, badge: "Soft · 1 шт", img: "img/yunitto-brush-soft-hd.jpg", name: { ru: "Зубная щётка Yunitto Soft в футляре, 1 шт", kk: "Қораптағы Yunitto Soft тіс щеткасы, 1 дана" } },
    { id: 63, brand: "yunitto", cat: "oral", price: 160, badge: "1 шт", img: "img/yunitto-brush-efficient.jpg", name: { ru: "Зубная щётка Yunitto пастельная, 1 шт", kk: "Yunitto пастель тіс щеткасы, 1 дана" } },
    { id: 64, brand: "yunitto", cat: "oral", price: 210, badge: "Премиум · 1 шт", img: "img/yunitto-brush-210.jpg", name: { ru: "Зубная щётка Yunitto Премиум, 1 шт", kk: "Yunitto Премиум тіс щеткасы, 1 дана" } },

    // Вата и салфетки
    { id: 15, brand: "yunitto", cat: "cotton", price: 360, badge: "100 шт", img: "img/yunitto-cotton-rounds-studio.jpg", name: { ru: "Ватные диски Yunitto Premium Quality, 100 шт", kk: "Yunitto Premium Quality мақта дискілері, 100 дана" } },
    { id: 37, brand: "yunitto", cat: "cotton", price: 430, badge: "80 шт", img: "img/yunitto-cotton-rounds-80.jpg", name: { ru: "Ватные диски Yunitto Premium Quality, 80 шт", kk: "Yunitto Premium Quality мақта дискілері, 80 дана" } },
    { id: 16, brand: "bafuri", cat: "cotton", price: 430, badge: "80 шт", img: "img/bafuri-cotton-rounds.jpg", name: { ru: "Ватные диски Bafuri Cotton Rounds, 80 шт", kk: "Bafuri Cotton Rounds мақта дискілері, 80 дана" } },
    { id: 39, brand: "bafuri", cat: "cotton", price: 360, badge: "120 шт", img: "img/bafuri-cotton-rounds-120.jpg", name: { ru: "Ватные диски Bafuri Cotton Rounds, 120 шт", kk: "Bafuri Cotton Rounds мақта дискілері, 120 дана" } },
    { id: 17, brand: "yunitto", cat: "cotton", price: 250, badge: "300 шт", img: "img/yunitto-buds-300-hd.jpg", name: { ru: "Ватные палочки Yunitto, 300 шт", kk: "Yunitto мақта таяқшалары, 300 дана" } },
    { id: 38, brand: "yunitto", cat: "cotton", price: 430, badge: "500 шт", img: "img/yunitto-buds-500-hd.jpg", name: { ru: "Ватные палочки Yunitto, 500 шт", kk: "Yunitto мақта таяқшалары, 500 дана" } },
    { id: 18, brand: "yunitto", cat: "cotton", price: 580, badge: "80 шт", img: "img/yunitto-wipes-80.jpg", name: { ru: "Влажные салфетки Yunitto, 80 шт", kk: "Yunitto дымқыл майлықтары, 80 дана" } },
    { id: 19, brand: "bafuri", cat: "cotton", price: 420, badge: "72 шт", img: "img/bafuri-wipes-72.jpg", name: { ru: "Влажные салфетки Bafuri, 72 шт", kk: "Bafuri дымқыл майлықтары, 72 дана" } },
    { id: 40, brand: "bafuri", cat: "cotton", price: 680, badge: "120 шт", img: "img/bafuri-wipes-120.jpg", name: { ru: "Влажные салфетки Bafuri, 120 шт", kk: "Bafuri дымқыл майлықтары, 120 дана" } },

    // Уход за телом
    { id: 20, brand: "yunitto", cat: "body", price: 1280, badge: "500 мл", img: "img/yunitto-shower-morning.jpg", name: { ru: "Гель для душа Yunitto Morning, 500 мл", kk: "Yunitto Morning душ гелі, 500 мл" } },
    { id: 21, brand: "yunitto", cat: "body", price: 1280, badge: "500 мл", img: "img/yunitto-shower-night.jpg", name: { ru: "Гель для душа Yunitto Night, 500 мл", kk: "Yunitto Night душ гелі, 500 мл" } },
    { id: 22, brand: "yunitto", cat: "body", price: 1500, badge: "500 мл", img: "img/yunitto-ginger.jpg", name: { ru: "Шампунь Yunitto с имбирём, 500 мл", kk: "Зімбірлі Yunitto шампуні, 500 мл" } },
    { id: 28, brand: "yunitto", cat: "body", price: 1750, badge: "500 мл", img: "img/yunitto-ginger-clean.jpg", name: { ru: "Маска для волос Yunitto с имбирём, 500 мл", kk: "Зімбірлі Yunitto шаш маскасы, 500 мл" } },
    { id: 23, brand: "yunitto", cat: "body", price: 1600, badge: "5 в 1 · 400 мл", img: "img/yunitto-women-shampoo.jpg", name: { ru: "Шампунь для женщин Yunitto 5 в 1, 400 мл", kk: "Әйелдерге арналған Yunitto 5-і-1 сусабыны, 400 мл" } },
    { id: 41, brand: "yunitto", cat: "body", price: 1000, badge: "3 в 1 · 300 мл", img: "img/yunitto-kids-shampoo.jpg", name: { ru: "Детский шампунь Yunitto 3 в 1, 300 мл", kk: "Балаларға арналған Yunitto 3-і-1 шампуні, 300 мл" } },
    { id: 24, brand: "yunitto", cat: "body", price: 500, badge: "Мыло", img: "img/yunitto-soap-lavender.jpg", name: { ru: "Парфюмированное мыло Yunitto Lavender", kk: "Yunitto Lavender иісті сабыны" } },
    { id: 25, brand: "yunitto", cat: "body", price: 500, badge: "Мыло", img: "img/yunitto-soap-fresh.jpg", name: { ru: "Парфюмированное мыло Yunitto Fresh Leaf", kk: "Yunitto Fresh Leaf иісті сабыны" } },
    { id: 26, brand: "yunitto", cat: "body", price: 500, badge: "Мыло", img: "img/yunitto-soap-pink.jpg", name: { ru: "Парфюмированное мыло Yunitto Pink Silk", kk: "Yunitto Pink Silk иісті сабыны" } },
    { id: 54, brand: "yunitto", cat: "body", price: 500, badge: "Подарочное", img: "img/yunitto-soap-trio.jpg", name: { ru: "Парфюмированное мыло Yunitto (цветочная серия)", kk: "Yunitto гүлді иісті сабыны" } },
    // Женская гигиена
    { id: 55, brand: "yunitto", cat: "hygiene", price: 340, badge: "Night 330 мм · 8 шт", img: "img/yunitto-pad-330-clean.jpg", name: { ru: "Прокладки Yunitto Night 330 мм (ночные, 8 шт)", kk: "Yunitto Night 330 мм түнгі төсемелері (8 дана)" } },
    { id: 82, brand: "yunitto", cat: "hygiene", price: 340, badge: "Night 280 мм · 10 шт", img: "img/yunitto-pad-280-clean.jpg", name: { ru: "Прокладки Yunitto Night 280 мм (ночные, 10 шт)", kk: "Yunitto Night 280 мм түнгі төсемелері (10 дана)" } },
    { id: 83, brand: "yunitto", cat: "hygiene", price: 340, badge: "Day 240 мм · 12 шт", img: "img/yunitto-pad-240-hd.jpg", name: { ru: "Прокладки Yunitto Day 240 мм (дневные, 12 шт)", kk: "Yunitto Day 240 мм күндізгі төсемелері (12 дана)" } },
    { id: 84, brand: "yunitto", cat: "hygiene", price: 340, badge: "180 мм · 30 шт", img: "img/yunitto-pad-180-clean.jpg", name: { ru: "Ежедневные прокладки Yunitto 180 мм (30 шт)", kk: "Yunitto 180 мм күнделікті төсемелері (30 дана)" } },
    { id: 85, brand: "yunitto", cat: "hygiene", price: 340, badge: "155 мм · 30 шт", img: "img/yunitto-pad-155-clean.jpg", name: { ru: "Ежедневные прокладки Yunitto 155 мм (30 шт)", kk: "Yunitto 155 мм күнделікті төсемелері (30 дана)" } },

    // Туалетная бумага
    { id: 42, brand: "yunitto", cat: "paper", price: 1350, badge: "10 рулонов", img: "img/yunitto-tissue-blue.jpg", name: { ru: "Туалетная бумага Yunitto, 10 рулонов (синяя)", kk: "Yunitto дәретхана қағазы, 10 орам (көк)" } },
    { id: 43, brand: "yunitto", cat: "paper", price: 1700, badge: "10 рулонов", img: "img/yunitto-tissue-orange.jpg", name: { ru: "Туалетная бумага Yunitto, 10 рулонов (оранжевая)", kk: "Yunitto дәретхана қағазы, 10 орам (қызғылт сары)" } },
    { id: 44, brand: "bafuri", cat: "paper", price: 950, badge: "10 рулонов", img: "img/bafuri-tissue-10.jpg", name: { ru: "Туалетная бумага Bafuri, 10 рулонов", kk: "Bafuri дәретхана қағазы, 10 орам" } },

    // Подгузники и уход (каждый размер отдельной карточкой)
    { id: 27, brand: "bafuri", cat: "baby", price: 2400, badge: "NB/1 · до 5 кг · 42 шт", img: "img/bafuri-diaper-nb-clean.jpg", name: { ru: "Подгузники Bafuri, размер 1 (NB, до 5 кг, 42 шт)", kk: "Bafuri жөргектері, 1-өлшем (NB, 5 кг дейін, 42 дана)" } },
    { id: 59, brand: "bafuri", cat: "baby", price: 3150, badge: "S/2 · 4–8 кг · 64 шт", img: "img/bafuri-diaper-s-clean.jpg", name: { ru: "Подгузники Bafuri, размер 2 (S, 4–8 кг, 64 шт)", kk: "Bafuri жөргектері, 2-өлшем (S, 4–8 кг, 64 дана)" } },
    { id: 65, brand: "bafuri", cat: "baby", price: 3150, badge: "M/3 · 6–11 кг · 58 шт", img: "img/bafuri-pack-m.jpg", name: { ru: "Подгузники Bafuri, размер 3 (M, 6–11 кг, 58 шт)", kk: "Bafuri жөргектері, 3-өлшем (M, 6–11 кг, 58 дана)" } },
    { id: 66, brand: "bafuri", cat: "baby", price: 3150, badge: "L/4 · 9–14 кг · 52 шт", img: "img/bafuri-diaper-l-clean.jpg", name: { ru: "Подгузники Bafuri, размер 4 (L, 9–14 кг, 52 шт)", kk: "Bafuri жөргектері, 4-өлшем (L, 9–14 кг, 52 дана)" } },
    { id: 67, brand: "bafuri", cat: "baby", price: 3150, badge: "XL/5 · 12–17 кг · 44 шт", img: "img/bafuri-diaper-xl-clean.jpg", name: { ru: "Подгузники Bafuri, размер 5 (XL, 12–17 кг, 44 шт)", kk: "Bafuri жөргектері, 5-өлшем (XL, 12–17 кг, 44 дана)" } },
    { id: 68, brand: "bafuri", cat: "baby", price: 3150, badge: "XXL/6 · от 15 кг · 40 шт", img: "img/bafuri-diaper-xxl-clean.jpg", name: { ru: "Подгузники Bafuri, размер 6 (XXL, от 15 кг, 40 шт)", kk: "Bafuri жөргектері, 6-өлшем (XXL, 15 кг-нан, 40 дана)" } },
    { id: 69, brand: "bafuri", cat: "baby", price: 3150, badge: "7 · от 17 кг", img: "img/bafuri-diaper-xxl-clean.jpg", name: { ru: "Подгузники Bafuri, размер 7 (от 17 кг)", kk: "Bafuri жөргектері, 7-өлшем (17 кг-нан)" } },

    { id: 56, brand: "bafuri", cat: "baby", price: 3150, badge: "Трусики M/3 · 6–11 кг · 46 шт", img: "img/bafuri-pants-m-clean.jpg", name: { ru: "Трусики Bafuri, размер 3 (M, 6–11 кг, 46 шт)", kk: "Bafuri жөргек-шалбаршалары, 3-өлшем (M, 6–11 кг, 46 дана)" } },
    { id: 71, brand: "bafuri", cat: "baby", price: 3150, badge: "Трусики L/4 · 9–14 кг · 44 шт", img: "img/bafuri-pants-l-clean.jpg", name: { ru: "Трусики Bafuri, размер 4 (L, 9–14 кг, 44 шт)", kk: "Bafuri жөргек-шалбаршалары, 4-өлшем (L, 9–14 кг, 44 дана)" } },
    { id: 72, brand: "bafuri", cat: "baby", price: 3150, badge: "Трусики XL/5 · 12–17 кг · 42 шт", img: "img/bafuri-pants-xl-clean.jpg", name: { ru: "Трусики Bafuri, размер 5 (XL, 12–17 кг, 42 шт)", kk: "Bafuri жөргек-шалбаршалары, 5-өлшем (XL, 12–17 кг, 42 дана)" } },
    { id: 60, brand: "bafuri", cat: "baby", price: 3150, badge: "Трусики XXL/6 · от 15 кг · 40 шт", img: "img/bafuri-pants-xxl-clean.jpg", name: { ru: "Трусики Bafuri, размер 6 (XXL, от 15 кг, 40 шт)", kk: "Bafuri жөргек-шалбаршалары, 6-өлшем (XXL, 15 кг-нан, 40 дана)" } },
    { id: 73, brand: "bafuri", cat: "baby", price: 3150, badge: "Трусики 7 · от 17 кг", img: "img/bafuri-pants-xxxl-clean.jpg", name: { ru: "Трусики Bafuri, размер 7 (от 17 кг)", kk: "Bafuri жөргек-шалбаршалары, 7-өлшем (17 кг-нан)" } },

    { id: 57, brand: "yunitto", cat: "baby", price: 3000, badge: "NB/1 · до 5 кг · 42 шт", img: "img/yunitto-diaper-nb-hd.jpg", name: { ru: "Подгузники Yunitto, размер 1 (NB, до 5 кг, 42 шт)", kk: "Yunitto жөргектері, 1-өлшем (NB, 5 кг дейін, 42 дана)" } },
    { id: 74, brand: "yunitto", cat: "baby", price: 4500, badge: "S/2 · 4–8 кг · 64 шт", img: "img/yunitto-diaper-s-hd.jpg", name: { ru: "Подгузники Yunitto, размер 2 (S, 4–8 кг, 64 шт)", kk: "Yunitto жөргектері, 2-өлшем (S, 4–8 кг, 64 дана)" } },
    { id: 75, brand: "yunitto", cat: "baby", price: 4500, badge: "M/3 · 6–11 кг · 60 шт", img: "img/yunitto-diaper-m-hd.jpg", name: { ru: "Подгузники Yunitto, размер 3 (M, 6–11 кг, 60 шт)", kk: "Yunitto жөргектері, 3-өлшем (M, 6–11 кг, 60 дана)" } },
    { id: 76, brand: "yunitto", cat: "baby", price: 4500, badge: "L/4 · 9–14 кг · 52 шт", img: "img/yunitto-diaper-l-hd.jpg", name: { ru: "Подгузники Yunitto, размер 4 (L, 9–14 кг, 52 шт)", kk: "Yunitto жөргектері, 4-өлшем (L, 9–14 кг, 52 дана)" } },
    { id: 77, brand: "yunitto", cat: "baby", price: 4500, badge: "XL/5 · 12–17 кг · 44 шт", img: "img/yunitto-pack-xl.jpg", name: { ru: "Подгузники Yunitto, размер 5 (XL, 12–17 кг, 44 шт)", kk: "Yunitto жөргектері, 5-өлшем (XL, 12–17 кг, 44 дана)" } },
    { id: 78, brand: "yunitto", cat: "baby", price: 4500, badge: "XXL/6 · от 15 кг · 40 шт", img: "img/yunitto-diaper-xxl-hd.jpg", name: { ru: "Подгузники Yunitto, размер 6 (XXL, от 15 кг, 40 шт)", kk: "Yunitto жөргектері, 6-өлшем (XXL, 15 кг-нан, 40 дана)" } },

    { id: 61, brand: "yunitto", cat: "baby", price: 4500, badge: "Трусики M/3 · 6–11 кг · 46 шт", img: "img/yunitto-pants-studio.jpg", name: { ru: "Трусики Yunitto, размер 3 (M, 6–11 кг, 46 шт)", kk: "Yunitto жөргек-шалбаршалары, 3-өлшем (M, 6–11 кг, 46 дана)" } },
    { id: 79, brand: "yunitto", cat: "baby", price: 4500, badge: "Трусики L/4 · 9–14 кг · 44 шт", img: "img/yunitto-pants-l-hd.jpg", name: { ru: "Трусики Yunitto, размер 4 (L, 9–14 кг, 44 шт)", kk: "Yunitto жөргек-шалбаршалары, 4-өлшем (L, 9–14 кг, 44 дана)" } },
    { id: 80, brand: "yunitto", cat: "baby", price: 4500, badge: "Трусики XL/5 · 12–17 кг · 42 шт", img: "img/yunitto-pants-xl-hd.jpg", name: { ru: "Трусики Yunitto, размер 5 (XL, 12–17 кг, 42 шт)", kk: "Yunitto жөргек-шалбаршалары, 5-өлшем (XL, 12–17 кг, 42 дана)" } },
    { id: 81, brand: "yunitto", cat: "baby", price: 4500, badge: "Трусики XXL/6 · от 15 кг · 40 шт", img: "img/yunitto-pants-xxl-hd.jpg", name: { ru: "Трусики Yunitto, размер 6 (XXL, от 15 кг, 40 шт)", kk: "Yunitto жөргек-шалбаршалары, 6-өлшем (XXL, 15 кг-нан, 40 дана)" } },

    // Сладости
    { id: 45, brand: "tokitoki", cat: "sweets", price: 330, badge: "Ассорти", img: "img/tokitoki-mix.jpg", name: { ru: "Мармелад Toki Toki, фруктовое ассорти", kk: "Toki Toki жемісті мармелады, ассорти" } },
    { id: 46, brand: "tokitoki", cat: "sweets", price: 2100, badge: "Большая пачка", img: "img/tokitoki-cantaloupe.jpg", name: { ru: "Мармелад Toki Toki Cantaloupe (дыня)", kk: "Toki Toki Cantaloupe қауын мармелады" } },
  ],
};
