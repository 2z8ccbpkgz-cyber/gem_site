// gemstone-public — юридические страницы: /privacy/ и /terms/ (+ /ro, /en). Добавлено 29.11.2026.
// Разметка и стили — те же, что у страницы /returns/ (site: assets/styles.css + pd.css), поэтому вид совпадает с сайтом.
// Тексты вшиты в этот модуль; менять — здесь и выкладывать воркер с keep_assets (статика не трогается).

export const LEGAL_RE = /^(\/ro|\/en)?\/kabinet\/(privacy|terms)\/?$/;

const EMAIL = "arax2015@gmail.com";
const IDNO = "1025600024105";
const UPDATED = { ru: "Редакция от 29 ноября 2026 г.", ro: "Ediția din 29 noiembrie 2026", en: "Last updated: 29 November 2026" };
const ADDR = {
  ru: "MD-2043, Республика Молдова, мун. Кишинёв, бд. Дачия 24/2, оф. 505",
  ro: "MD-2043, Republica Moldova, mun. Chișinău, bd. Dacia 24/2, of. 505",
  en: "MD-2043, Republic of Moldova, Chișinău, bd. Dacia 24/2, office 505",
};

const T = {
  ru: {
    html: "ru", locale: "ru_RU", pre: "", home: "Главная", site: "Gemstone.md",
    nav: { privacy: "Политика конфиденциальности", terms: "Условия использования", returns: "Возврат и обмен" },
    seller: "Продавец: ASTROGEMS S.R.L. · IDNO " + IDNO + " · Instagram: @gemstone.md · Шоурум: бд. Дачия 24/2, оф. 505, Кишинёв",
    privacy: {
      title: "Политика конфиденциальности",
      desc: "Какие персональные данные обрабатывает ASTROGEMS S.R.L. (Gemstone.md), зачем, кому передаёт, сколько хранит и как удалить данные.",
      lead: "Как ASTROGEMS S.R.L. (бренд «Astra Gems» / GemStone, сайт gemstone.md; далее «мы») обрабатывает персональные данные посетителей сайта, покупателей и людей, которые пишут нам через сайт и наши официальные аккаунты в социальных сетях.",
      s: [
        { h: "1. Кто отвечает за данные", p: ["Оператор данных — ASTROGEMS S.R.L., IDNO " + IDNO + ", {ADDR}. Контакт по вопросам данных: {EMAIL}.", "Мы обрабатываем данные в соответствии с применимым законодательством Республики Молдова о защите персональных данных, а для покупателей из Европейского союза — с GDPR там, где он применим."] },
        { h: "2. Какие данные мы обрабатываем", p: [[
          "Заказы и заявки: имя, контакт (телефон, ник в мессенджере или e-mail), страна и город, адрес доставки, состав заказа, комментарий, статус оплаты.",
          "Личный кабинет на сайте («Мой космос»): Telegram-идентификатор, имя и ник, с помощью которых Вы входите, и сведения, которые Вы добавляете сами, например дата, время и место рождения для подбора камня.",
          "Сообщения и комментарии: когда Вы пишете нам или комментируете публикации в наших официальных аккаунтах Instagram, Facebook, ВКонтакте, TikTok или в Telegram, мы получаем идентификатор и имя Вашего аккаунта, текст сообщения или комментария, время и публикацию, а также то, что Вы сами решили сообщить (например адрес доставки или дату рождения). Пароли и остальное содержимое Ваших аккаунтов мы не получаем.",
          "Статистика сайта: обезличенная, без cookie. IP-адрес мы не сохраняем; храним суточный псевдонимный код посетителя, просмотренную страницу, язык, тип устройства, примерную страну и город и источник перехода.",
          "Платежи: оплата картой проходит на странице платёжного провайдера. Номера карт мы не получаем и не храним, получаем только сумму и статус платежа."
        ]] },
        { h: "3. Зачем и на каком основании", p: [[
          "Отвечать на вопросы и вести переписку в одном месте, чтобы ни одно обращение не потерялось (законный интерес и действия до заключения договора).",
          "Подтверждать и выполнять заказы, организовывать оплату и доставку (договор).",
          "Вести бухгалтерский и налоговый учёт, учёт гарантийных обращений (требование закона).",
          "Готовить персональный подбор камней, если Вы сообщаете данные рождения (Ваше согласие, которое можно отозвать).",
          "Обеспечивать безопасность сайта и систем, улучшать сервис (законный интерес)."
        ], "Мы не продаём персональные данные, не используем их для рекламного профилирования и не обучаем на них собственные модели ИИ."] },
        { h: "4. Ответы с помощью ИИ", p: ["Часть ответов на сообщения и комментарии готовится с помощью инструментов ИИ (например, составить текст или перевести его) и обрабатывается под контролем наших сотрудников. В любой момент можно попросить, чтобы с Вами общался человек."] },
        { h: "5. Кому мы передаём данные", p: ["Только в необходимом объёме и на условиях договоров или правил поставщиков:", [
          "Cloudflare — хостинг, базы данных и инфраструктура обработки;",
          "Google — таблицы и файлы с записями о продажах и каталогом;",
          "Anthropic — сервис ИИ для составления черновиков и разметки ответов;",
          "Telegram — внутренние уведомления нашей команды о новых заказах;",
          "платёжные провайдеры, подключённые при оформлении заказа;",
          "курьерские и почтовые службы (имя, телефон, адрес) — если Вы заказываете доставку;",
          "платформы, через которые Вы с нами связываетесь (Meta, TikTok, ВКонтакте), — они обрабатывают сообщения по собственным правилам."
        ], "Часть поставщиков находится за пределами Молдовы и Европейского экономического пространства; они применяют стандартные договорные или равноценные меры защиты. Органам власти данные передаются только там, где этого требует закон."] },
        { h: "6. Сколько мы храним", p: [[
          "Заказы, платежи и бухгалтерские записи — столько, сколько требуют бухгалтерское, налоговое законодательство и законодательство о защите прав потребителей.",
          "Переписка и комментарии с клиентами — до 24 месяцев после последнего контакта, затем удаляются или обезличиваются; раньше — по Вашему запросу.",
          "Данные личного кабинета — пока Вы не удалите кабинет или не попросите нас об этом.",
          "Статистика сайта — обезличенная и агрегированная."
        ]] },
        { h: "7. Как мы защищаем данные", p: ["Данные передаются по защищённым соединениям (TLS) и хранятся в зашифрованном виде у поставщика инфраструктуры. Доступ имеют только уполномоченные сотрудники, которые входят по индивидуальному одноразовому коду на e-mail; ключи доступа хранятся в защищённом хранилище секретов, а не в коде. О нарушении защиты данных мы сообщим Вам и уполномоченному органу там, где это требует закон."] },
        { h: "8. Ваши права", p: ["Вы вправе получить доступ к своим данным и копию, исправить их, удалить, ограничить обработку, возразить против неё, отозвать согласие и получить данные в переносимом виде. Напишите на {EMAIL} — мы ответим в течение 30 дней. Вы также можете обратиться с жалобой в уполномоченный орган по защите персональных данных (в Молдове — Национальный центр по защите персональных данных) или в орган по месту Вашего проживания."] },
        { h: "9. Удаление данных и отзыв доступа", id: "data-deletion", p: [
          "Чтобы удалить свои данные, напишите на {EMAIL} или отправьте сообщение в любом из наших официальных аккаунтов со словами «удалить данные» и укажите аккаунт, из которого Вы писали. Мы удалим связанные с ним данные в течение 30 дней и подтвердим это.",
          "Если Вы подключали или разрешали нашему приложению доступ к социальной сети (например, к TikTok), отозвать доступ можно в любой момент в настройках этой платформы, в разделе подключённых приложений. После отзыва мы перестаём получать данные, сразу удаляем сохранённые ключи доступа, а полученные по этому разрешению данные — в течение 30 дней."
        ] },
        { h: "10. Дети", p: ["Наши услуги не предназначены для лиц младше 18 лет, и мы сознательно не собираем их данные."] },
        { h: "11. Изменения", p: ["Мы можем обновлять эту политику; актуальная редакция всегда по этому адресу, дата редакции указана вверху."] },
      ],
    },
    terms: {
      title: "Условия использования",
      desc: "Условия использования сайта Gemstone.md, заказов и общения с нами в социальных сетях (ASTROGEMS S.R.L.).",
      lead: "Эти условия действуют для сайта gemstone.md, заказов через него и общения с нами в наших официальных аккаунтах. Продавец и оператор сайта — ASTROGEMS S.R.L. («мы»).",
      s: [
        { h: "1. Кто мы", p: ["ASTROGEMS S.R.L., IDNO " + IDNO + ", {ADDR}. Контакт: {EMAIL}; Instagram @gemstone.md. Пользуясь сайтом или отправляя заказ, Вы принимаете эти условия."] },
        { h: "2. Что мы предлагаем", p: ["Украшения из натуральных камней и серебра 925, наборы-капсулы, подбор камня по дате рождения, консультации и мастер-классы, шоурум в Кишинёве. Каталог на сайте обновляется автоматически."] },
        { h: "3. Заказ, цена, оплата", p: [[
          "Заказ из корзины — это заявка. Он становится обязательным после подтверждения менеджером, который уточняет наличие, адрес и способ оплаты.",
          "Цены указаны в леях, евро или рублях и действуют на момент подтверждения. Стоимость доставки показана в корзине; от 3 000 лей суммы изделий доставка за наш счёт, самовывоз из шоурума бесплатный.",
          "Оплата проходит на странице платёжного провайдера или другим согласованным способом. Мы не просим данные карты, пароли и коды в сообщениях."
        ]] },
        { h: "4. Возврат и обмен", p: ["Правила возврата и обмена — на странице {RETURNS}. Право отказаться от покупки, сделанной дистанционно, действует в течение 14 дней, за исключением изделий, изготовленных по Вашему индивидуальному заказу."] },
        { h: "5. Описание изделий и подбор камня", p: ["Натуральные камни различаются цветом и рисунком, поэтому фото передают общий вид, а не точную копию. Украшение мы предлагаем как визуальный якорь и ритуал фокуса; мы не обещаем лечебного или гарантированного эффекта. Подбор камня по дате рождения и другие астрологические материалы носят информационный характер и не заменяют медицинскую, юридическую или финансовую консультацию."] },
        { h: "6. Общение в социальных сетях", p: [[
          "Мы отвечаем в личных сообщениях и под публикациями на наших официальных аккаунтах; часть ответов готовится с помощью ИИ под контролем сотрудников.",
          "Мы не пишем первыми незнакомым людям и не рассылаем массовых сообщений. Ссылки на оплату мы отправляем только на gemstone.md или страницы платёжных провайдеров.",
          "Не присылайте нам номера карт и пароли."
        ]] },
        { h: "7. Правила использования", p: ["Не используйте сайт для незаконных целей, не нарушайте его работу, не копируйте каталог автоматически и берегите доступ к личному кабинету."] },
        { h: "8. Интеллектуальная собственность", p: ["Тексты, фотографии, оформление и подборки на сайте принадлежат ASTROGEMS S.R.L. или используются на законных основаниях. Копировать и распространять их без нашего согласия нельзя."] },
        { h: "9. Ответственность", p: ["Мы отвечаем в пределах, допустимых законом, и не исключаем права потребителя, установленные законодательством Республики Молдова. Мы не отвечаем за перебои в работе платформ и провайдеров, которые не зависят от нас."] },
        { h: "10. Персональные данные", p: ["Как мы обрабатываем данные — в {PRIVACY}."] },
        { h: "11. Право и споры", p: ["Применяется право Республики Молдова. Споры мы стараемся решить переговорами; если не получилось — в судах по месту нашего нахождения (Кишинёв), без ущерба для обязательных прав потребителя."] },
        { h: "12. Изменения", p: ["Мы можем менять эти условия; актуальная редакция — по этому адресу, дата указана вверху."] },
      ],
    },
  },

  ro: {
    html: "ro", locale: "ro_RO", pre: "/ro", home: "Acasă", site: "Gemstone.md",
    nav: { privacy: "Politica de confidențialitate", terms: "Termeni și condiții", returns: "Returnare și schimb" },
    seller: "Vânzător: ASTROGEMS S.R.L. · IDNO " + IDNO + " · Instagram: @gemstone.md · Showroom: bd. Dacia 24/2, of. 505, Chișinău",
    privacy: {
      title: "Politica de confidențialitate",
      desc: "Ce date personale prelucrează ASTROGEMS S.R.L. (Gemstone.md), de ce, cui le transmite, cât timp le păstrează și cum le puteți șterge.",
      lead: "Cum prelucrează ASTROGEMS S.R.L. (marca „Astra Gems” / GemStone, site gemstone.md; în continuare „noi”) datele cu caracter personal ale vizitatorilor, clienților și persoanelor care ne scriu prin site și prin conturile noastre oficiale din rețelele sociale.",
      s: [
        { h: "1. Cine răspunde de date", p: ["Operatorul datelor este ASTROGEMS S.R.L., IDNO " + IDNO + ", {ADDR}. Contact pentru chestiuni privind datele: {EMAIL}.", "Prelucrăm datele conform legislației aplicabile a Republicii Moldova privind protecția datelor cu caracter personal și, pentru clienții din Uniunea Europeană, conform GDPR, acolo unde acesta se aplică."] },
        { h: "2. Ce date prelucrăm", p: [[
          "Comenzi și solicitări: nume, contact (telefon, nume de utilizator într-un mesager sau e-mail), țara și orașul, adresa de livrare, conținutul comenzii, comentariu, starea plății.",
          "Contul personal de pe site („Cosmosul meu”): identificatorul Telegram, numele și numele de utilizator cu care vă autentificați, precum și datele pe care le adăugați singur, de exemplu data, ora și locul nașterii pentru alegerea pietrei.",
          "Mesaje și comentarii: când ne scrieți sau comentați publicațiile din conturile noastre oficiale de Instagram, Facebook, VK, TikTok sau Telegram, primim identificatorul și numele contului dvs., textul mesajului sau al comentariului, ora și publicația respectivă, precum și ce alegeți să ne comunicați (de exemplu adresa de livrare sau data nașterii). Nu primim parole și nici restul conținutului conturilor dvs.",
          "Statistica site-ului: anonimizată, fără cookie-uri. Nu păstrăm adresa IP; păstrăm un cod zilnic pseudonim al vizitatorului, pagina vizualizată, limba, tipul dispozitivului, țara și orașul aproximative și sursa vizitei.",
          "Plăți: plata cu cardul se face pe pagina furnizorului de plăți. Nu primim și nu păstrăm numerele cardurilor; primim doar suma și starea plății."
        ]] },
        { h: "3. De ce și pe ce temei", p: [[
          "Pentru a răspunde întrebărilor și a păstra conversația într-un singur loc, astfel încât nicio solicitare să nu se piardă (interes legitim și măsuri precontractuale).",
          "Pentru a confirma și onora comenzile, a organiza plata și livrarea (contract).",
          "Pentru evidența contabilă și fiscală și pentru solicitările de garanție (obligație legală).",
          "Pentru alegerea personalizată a pietrelor, dacă ne comunicați datele nașterii (consimțământul dvs., pe care îl puteți retrage).",
          "Pentru securitatea site-ului și a sistemelor și pentru îmbunătățirea serviciului (interes legitim)."
        ], "Nu vindem date personale, nu le folosim pentru profilare publicitară și nu antrenăm cu ele propriile modele de inteligență artificială."] },
        { h: "4. Răspunsuri cu ajutorul IA", p: ["O parte din răspunsurile la mesaje și comentarii sunt pregătite cu ajutorul unor instrumente de inteligență artificială (de exemplu pentru a redacta sau a traduce un text) și sunt gestionate sub supravegherea personalului nostru. Puteți cere oricând să fiți deservit de o persoană."] },
        { h: "5. Cui transmitem datele", p: ["Doar în măsura necesară și în baza contractelor sau a condițiilor furnizorilor:", [
          "Cloudflare — găzduire, baze de date și infrastructură de prelucrare;",
          "Google — foi de calcul și fișiere cu evidența vânzărilor și catalogul;",
          "Anthropic — serviciu de IA folosit pentru ciorne și clasificarea răspunsurilor;",
          "Telegram — notificări interne către echipa noastră despre comenzi noi;",
          "furnizorii de plăți conectați la finalizarea comenzii;",
          "firmele de curierat și poștă (nume, telefon, adresă) — dacă alegeți livrarea;",
          "platformele prin care ne contactați (Meta, TikTok, VK), care prelucrează mesajele conform propriilor reguli."
        ], "Unii furnizori se află în afara Republicii Moldova și a Spațiului Economic European; aceștia aplică clauze contractuale standard sau garanții echivalente. Transmitem date autorităților doar când legea o impune."] },
        { h: "6. Cât timp păstrăm datele", p: [[
          "Comenzile, plățile și evidențele contabile — pe durata cerută de legislația contabilă, fiscală și de protecție a consumatorilor.",
          "Conversațiile și comentariile cu clienții — până la 24 de luni de la ultimul contact, apoi sunt șterse sau anonimizate; mai devreme, la cererea dvs.",
          "Datele contului personal — până când ștergeți contul sau ne cereți acest lucru.",
          "Statistica site-ului — anonimizată și agregată."
        ]] },
        { h: "7. Cum protejăm datele", p: ["Datele circulă prin conexiuni securizate (TLS) și sunt stocate criptat la furnizorul de infrastructură. Au acces doar angajații autorizați, care se autentifică cu un cod unic trimis pe e-mail; cheile de acces sunt păstrate într-un spațiu protejat pentru secrete, nu în cod. Vă vom anunța, împreună cu autoritatea competentă, despre o încălcare a securității datelor acolo unde legea o cere."] },
        { h: "8. Drepturile dvs.", p: ["Aveți dreptul de acces la datele dvs. și la o copie, de rectificare, de ștergere, de restricționare a prelucrării, de opoziție, de retragere a consimțământului și de portabilitate. Scrieți-ne la {EMAIL} — vă răspundem în 30 de zile. Puteți depune o plângere la autoritatea competentă pentru protecția datelor (în Republica Moldova — Centrul Național pentru Protecția Datelor cu Caracter Personal) sau la autoritatea din țara dvs. de reședință."] },
        { h: "9. Ștergerea datelor și retragerea accesului", id: "data-deletion", p: [
          "Pentru a vă șterge datele, scrieți la {EMAIL} sau trimiteți un mesaj în oricare dintre conturile noastre oficiale cu cuvintele „ștergeți datele” și indicați contul de pe care ne-ați scris. Vom șterge datele asociate în 30 de zile și vă vom confirma.",
          "Dacă ați conectat sau ați permis aplicației noastre accesul la o rețea socială (de exemplu TikTok), puteți retrage accesul oricând din setările platformei respective, la aplicațiile conectate. După retragere încetăm să primim date, ștergem imediat cheile de acces păstrate, iar datele primite prin acea autorizare — în 30 de zile."
        ] },
        { h: "10. Copii", p: ["Serviciile noastre nu sunt destinate persoanelor sub 18 ani și nu colectăm cu bună știință datele acestora."] },
        { h: "11. Modificări", p: ["Putem actualiza această politică; ediția în vigoare este întotdeauna la această adresă, iar data ediției este indicată în partea de sus."] },
      ],
    },
    terms: {
      title: "Termeni și condiții",
      desc: "Termenii de utilizare a site-ului Gemstone.md, de plasare a comenzilor și de comunicare cu noi în rețelele sociale (ASTROGEMS S.R.L.).",
      lead: "Acești termeni se aplică site-ului gemstone.md, comenzilor făcute prin el și comunicării cu noi în conturile noastre oficiale. Vânzătorul și operatorul site-ului este ASTROGEMS S.R.L. („noi”).",
      s: [
        { h: "1. Cine suntem", p: ["ASTROGEMS S.R.L., IDNO " + IDNO + ", {ADDR}. Contact: {EMAIL}; Instagram @gemstone.md. Folosind site-ul sau trimițând o comandă, acceptați acești termeni."] },
        { h: "2. Ce oferim", p: ["Bijuterii din pietre naturale și argint 925, seturi-capsule, alegerea pietrei după data nașterii, consultații și ateliere, showroom la Chișinău. Catalogul de pe site se actualizează automat."] },
        { h: "3. Comanda, prețul, plata", p: [[
          "Comanda din coș este o solicitare. Devine obligatorie după confirmarea de către manager, care verifică disponibilitatea, adresa și modalitatea de plată.",
          "Prețurile sunt exprimate în lei, euro sau ruble și sunt valabile la momentul confirmării. Costul livrării este afișat în coș; de la 3 000 lei valoare a produselor livrarea este pe contul nostru, iar ridicarea din showroom este gratuită.",
          "Plata se face pe pagina furnizorului de plăți sau în alt mod convenit. Nu solicităm date de card, parole sau coduri prin mesaje."
        ]] },
        { h: "4. Returnare și schimb", p: ["Regulile de returnare și schimb se găsesc pe pagina {RETURNS}. Dreptul de retragere pentru o achiziție la distanță este de 14 zile, cu excepția produselor realizate la comanda dvs. individuală."] },
        { h: "5. Descrierea produselor și alegerea pietrei", p: ["Pietrele naturale diferă ca nuanță și desen, de aceea fotografiile redau aspectul general, nu o copie exactă. Oferim bijuteria ca ancoră vizuală și ritual de concentrare; nu promitem efecte curative sau garantate. Alegerea pietrei după data nașterii și celelalte materiale astrologice au caracter informativ și nu înlocuiesc o consultație medicală, juridică sau financiară."] },
        { h: "6. Comunicarea în rețelele sociale", p: [[
          "Răspundem în mesaje private și sub publicațiile din conturile noastre oficiale; o parte din răspunsuri sunt pregătite cu ajutorul IA, sub supravegherea personalului.",
          "Nu scriem primii unor persoane necunoscute și nu trimitem mesaje în masă. Linkurile de plată le trimitem doar către gemstone.md sau paginile furnizorilor de plăți.",
          "Nu ne trimiteți numere de card și parole."
        ]] },
        { h: "7. Reguli de utilizare", p: ["Nu folosiți site-ul în scopuri ilegale, nu îi afectați funcționarea, nu copiați automat catalogul și păstrați în siguranță accesul la contul personal."] },
        { h: "8. Proprietate intelectuală", p: ["Textele, fotografiile, designul și selecțiile de pe site aparțin ASTROGEMS S.R.L. sau sunt folosite în mod legal. Nu pot fi copiate sau distribuite fără acordul nostru."] },
        { h: "9. Răspundere", p: ["Răspundem în limitele permise de lege și nu excludem drepturile consumatorului prevăzute de legislația Republicii Moldova. Nu răspundem pentru întreruperile platformelor și ale furnizorilor care nu depind de noi."] },
        { h: "10. Date personale", p: ["Cum prelucrăm datele — în {PRIVACY}."] },
        { h: "11. Legea aplicabilă și litigii", p: ["Se aplică legea Republicii Moldova. Încercăm să rezolvăm litigiile prin negociere; dacă nu reușim — în instanțele de la sediul nostru (Chișinău), fără a afecta drepturile imperative ale consumatorului."] },
        { h: "12. Modificări", p: ["Putem modifica acești termeni; ediția în vigoare este la această adresă, iar data este indicată în partea de sus."] },
      ],
    },
  },

  en: {
    html: "en", locale: "en_GB", pre: "/en", home: "Home", site: "Gemstone.md",
    nav: { privacy: "Privacy Policy", terms: "Terms of Use", returns: "Returns and exchange" },
    seller: "Seller: ASTROGEMS S.R.L. · IDNO " + IDNO + " · Instagram: @gemstone.md · Showroom: bd. Dacia 24/2, office 505, Chișinău",
    privacy: {
      title: "Privacy Policy",
      desc: "What personal data ASTROGEMS S.R.L. (Gemstone.md) processes, why, who receives it, how long it is kept and how to have it deleted.",
      lead: "How ASTROGEMS S.R.L. (the brand “Astra Gems” / GemStone, website gemstone.md; “we”) processes the personal data of website visitors, customers and people who contact us through the website and our official social-media accounts.",
      s: [
        { h: "1. Who is responsible for the data", p: ["The data controller is ASTROGEMS S.R.L., IDNO " + IDNO + ", {ADDR}. Contact for data matters: {EMAIL}.", "We process data under the applicable personal data protection law of the Republic of Moldova and, for customers in the European Union, under the GDPR where it applies."] },
        { h: "2. What data we process", p: [[
          "Orders and requests: name, contact (phone, messenger handle or e-mail), country and city, delivery address, items ordered, comment, payment status.",
          "Personal account on the website (“My cosmos”): the Telegram ID, name and username you sign in with, and details you choose to add yourself, for example birth date, time and place for a stone reading.",
          "Messages and comments: when you write to us or comment on posts in our official accounts on Instagram, Facebook, VK, TikTok or Telegram, we receive your account ID and name, the text of your message or comment, the time and the post concerned, and anything you decide to tell us (for example a delivery address or a birth date). We do not receive your passwords or the other content of your accounts.",
          "Website statistics: anonymous, without cookies. We do not store your IP address; we keep a daily pseudonymous visitor code, the page viewed, language, device type, approximate country and city, and the source of the visit.",
          "Payments: card payments are made on the payment provider’s page. We do not receive or store card numbers; we receive only the amount and the payment status."
        ]] },
        { h: "3. Why we process data and on what basis", p: [[
          "To answer your questions and keep your conversation in one place so that no request is lost (legitimate interest and steps before a contract).",
          "To confirm and fulfil orders and to arrange payment and delivery (contract).",
          "To keep accounting, tax and warranty records (legal obligation).",
          "To prepare a personal stone selection where you give us birth data (your consent, which you can withdraw).",
          "To keep the website and our systems secure and to improve the service (legitimate interest)."
        ], "We do not sell personal data, do not use it for advertising profiling and do not use it to train our own AI models."] },
        { h: "4. AI-assisted replies", p: ["Some replies to messages and comments are prepared with the help of AI tools (for example to draft or translate a text) and are handled under the supervision of our staff. You can ask at any time to be served by a person."] },
        { h: "5. Who receives data", p: ["Only as needed, and under contracts or the providers’ terms:", [
          "Cloudflare — hosting, databases and processing infrastructure;",
          "Google — spreadsheets and files with sales records and the catalogue;",
          "Anthropic — an AI service used to draft and classify replies;",
          "Telegram — internal notifications to our team about new orders;",
          "payment providers connected at checkout;",
          "courier and postal services (name, phone, address) if you order delivery;",
          "the platforms through which you contact us (Meta, TikTok, VK), which process messages under their own rules."
        ], "Some providers are located outside Moldova and the European Economic Area; they apply standard contractual or equivalent safeguards. We disclose data to authorities only where the law requires."] },
        { h: "6. How long we keep data", p: [[
          "Orders, payments and accounting records: for the period required by accounting, tax and consumer-protection law.",
          "Conversations and comments with customers: up to 24 months after the last contact, then deleted or anonymised; earlier on your request.",
          "Account data: until you delete your account or ask us to.",
          "Website statistics: anonymous and aggregated."
        ]] },
        { h: "7. How we protect data", p: ["Data is sent over encrypted connections (TLS) and stored encrypted at rest by our infrastructure provider. Only authorised staff have access, signing in with an individual one-time code sent to their e-mail; access keys are kept in protected secret storage, not in code. We will notify you and the competent authority of a data breach where the law requires."] },
        { h: "8. Your rights", p: ["You may ask for access to your data and a copy, correction, deletion, restriction of processing, object to processing, withdraw consent and receive your data in a portable form. Write to {EMAIL}; we reply within 30 days. You may also complain to the competent data protection authority (in Moldova, the National Centre for Personal Data Protection) or to the authority in your country of residence."] },
        { h: "9. Deleting your data and revoking access", id: "data-deletion", p: [
          "To have your data deleted, write to {EMAIL} or send a message in any of our official accounts with the words “delete my data”, naming the account you wrote from. We delete the data linked to it within 30 days and confirm.",
          "If you connected or authorised our application to access a social account (for example TikTok), you can revoke that access at any time in the platform’s settings, under connected apps. After revocation we stop receiving data, delete the stored access tokens immediately and delete the data received through that authorisation within 30 days."
        ] },
        { h: "10. Children", p: ["Our services are not intended for persons under 18 and we do not knowingly collect their data."] },
        { h: "11. Changes", p: ["We may update this policy; the current version is always at this address, with its date at the top."] },
      ],
    },
    terms: {
      title: "Terms of Use",
      desc: "Terms for using the Gemstone.md website, placing orders and communicating with us on social media (ASTROGEMS S.R.L.).",
      lead: "These terms apply to the website gemstone.md, orders placed through it and communication with us in our official accounts. The seller and website operator is ASTROGEMS S.R.L. (“we”).",
      s: [
        { h: "1. Who we are", p: ["ASTROGEMS S.R.L., IDNO " + IDNO + ", {ADDR}. Contact: {EMAIL}; Instagram @gemstone.md. By using the website or sending an order you accept these terms."] },
        { h: "2. What we offer", p: ["Jewelry made of natural stones and 925 silver, capsule sets, stone selection by birth date, consultations and workshops, and a showroom in Chișinău. The catalogue on the website updates automatically."] },
        { h: "3. Orders, prices, payment", p: [[
          "An order from the cart is a request. It becomes binding once a manager confirms it, checking availability, address and payment method.",
          "Prices are in lei, euro or rubles and apply at the time of confirmation. Delivery cost is shown in the cart; from 3,000 lei of goods delivery is at our expense, and pickup in the showroom is free.",
          "Payment is made on the payment provider’s page or in another agreed way. We never ask for card details, passwords or codes in messages."
        ]] },
        { h: "4. Returns and exchange", p: ["The rules for returns and exchange are on the {RETURNS} page. The right to withdraw from a distance purchase is 14 days, except for pieces made to your individual order."] },
        { h: "5. Product descriptions and stone selection", p: ["Natural stones differ in colour and pattern, so photos show the general look, not an exact copy. We offer jewelry as a visual anchor and a focus ritual; we do not promise healing or guaranteed results. Stone selection by birth date and other astrological material are informational and do not replace medical, legal or financial advice."] },
        { h: "6. Communication on social media", p: [[
          "We reply in direct messages and under posts in our official accounts; some replies are prepared with AI under staff supervision.",
          "We do not message strangers first and do not send bulk messages. We send payment links only to gemstone.md or the payment providers’ pages.",
          "Do not send us card numbers or passwords."
        ]] },
        { h: "7. Rules of use", p: ["Do not use the website for unlawful purposes, disrupt it, copy the catalogue automatically, and keep access to your personal account safe."] },
        { h: "8. Intellectual property", p: ["The texts, photographs, design and selections on the website belong to ASTROGEMS S.R.L. or are used lawfully. They may not be copied or distributed without our consent."] },
        { h: "9. Liability", p: ["We are liable to the extent the law allows and do not exclude the consumer rights provided by the law of the Republic of Moldova. We are not responsible for outages of platforms and providers beyond our control."] },
        { h: "10. Personal data", p: ["How we process data is described in the {PRIVACY}."] },
        { h: "11. Governing law and disputes", p: ["The law of the Republic of Moldova applies. We try to resolve disputes by negotiation; failing that, in the courts at our seat (Chișinău), without prejudice to mandatory consumer rights."] },
        { h: "12. Changes", p: ["We may change these terms; the current version is at this address, with its date at the top."] },
      ],
    },
  },
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function fill(text, lang, base) {
  const t = T[lang];
  return esc(text)
    .replace(/\{ADDR\}/g, esc(ADDR[lang]))
    .replace(/\{EMAIL\}/g, '<a href="mailto:' + EMAIL + '">' + EMAIL + "</a>")
    .replace(/\{RETURNS\}/g, '<a href="' + t.pre + '/returns/">«' + esc(t.nav.returns) + "»</a>")
    .replace(/\{PRIVACY\}/g, '<a href="' + t.pre + '/kabinet/privacy/">' + esc(t.nav.privacy) + "</a>");
}

function render(kind, lang) {
  const t = T[lang], pg = t[kind], base = "https://gemstone.md";
  const url = base + t.pre + "/kabinet/" + kind + "/";
  const alt = (l) => T[l].pre + "/kabinet/" + kind + "/";
  const title = pg.title + " · " + t.site;
  const body = pg.s.map((s) => {
    const items = s.p.map((p) => Array.isArray(p)
      ? '<ul class="lg__ul">' + p.map((li) => "<li>" + fill(li, lang) + "</li>").join("") + "</ul>"
      : '<p class="pd__d">' + fill(p, lang) + "</p>").join("");
    return '<h2 class="pd__h"' + (s.id ? ' id="' + s.id + '"' : "") + ">" + esc(s.h) + "</h2>" + items;
  }).join("");
  const other = kind === "privacy" ? "terms" : "privacy";
  const flags = { ru: ["fl--ru", "Русский", "RU"], ro: ["fl--md", "Română", "RO"], en: ["fl--gb", "English", "EN"] };
  const langsw = ["ru", "ro", "en"].map((l) => '<a href="' + alt(l) + '"' + (l === lang ? ' class="on"' : "") + ' hreflang="' + l + '" lang="' + l + '" title="' + flags[l][1] + '"><i class="fl ' + flags[l][0] + '" aria-hidden="true"></i><span class="dd__n">' + flags[l][1] + '</span><span class="dd__c">' + flags[l][2] + "</span></a>").join("");
  return '<!DOCTYPE html>\n<html lang="' + t.html + '">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + esc(title) + '</title>\n<meta name="description" content="' + esc(pg.desc) + '">\n<link rel="canonical" href="' + url + '">\n'
    + '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;1,6..72,300;1,6..72,400&family=Public+Sans:wght@300;400;500&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">\n'
    + '<link rel="alternate" hreflang="ru" href="' + base + alt("ru") + '"><link rel="alternate" hreflang="ro" href="' + base + alt("ro") + '"><link rel="alternate" hreflang="en" href="' + base + alt("en") + '"><link rel="alternate" hreflang="x-default" href="' + base + alt("ru") + '">\n'
    + '<link rel="icon" href="/assets/favicon.ico" sizes="any">\n<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32x32.png">\n<link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png">\n<link rel="stylesheet" href="/assets/styles.css">\n<link rel="stylesheet" href="/assets/pd.css">\n'
    + '<style>.lg__ul{margin:.2rem 0 .4rem 1.1rem;padding:0;display:flex;flex-direction:column;gap:.45rem;font-size:.95rem;line-height:1.65;color:var(--ink-soft)}.lg__ul a,.pd__d a{color:var(--labradorite);text-decoration:none;border-bottom:1px solid rgba(56,90,107,.35)}.lg__nav{display:flex;flex-wrap:wrap;gap:.4rem 1.2rem;margin-top:1.4rem;font:.7rem var(--f-m);letter-spacing:.08em;text-transform:uppercase}.lg__nav a{color:var(--ink-soft);text-decoration:none;border-bottom:1px solid rgba(19,22,26,.2)}</style>\n'
    + '<meta name="robots" content="index,follow">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="Gemstone.md">\n<meta property="og:title" content="' + esc(title) + '">\n<meta property="og:description" content="' + esc(pg.desc) + '">\n<meta property="og:url" content="' + url + '">\n<meta property="og:image" content="https://gemstone.md/assets/og.jpg">\n<meta property="og:locale" content="' + t.locale + '">\n'
    + '<meta name="msvalidate.01" content="F5F4988AB66745E8582839EDBF27A096">\n<meta name="yandex-verification" content="8cf88ddeeba5f69c">\n<meta name="google-site-verification" content="yEEkVI5008o9FIY8TOy2XqPGxiluU67EckeJp0zb3LM">\n</head>\n<body class="no-bar">\n'
    + '<div class="langsw-top"><div class="tb-left"><a class="tb-back" href="' + (t.pre || "") + '/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span>' + esc(t.home) + '</span></a><a class="tb-home" href="' + (t.pre || "") + '/">Gemstone.md</a></div><div class="langsw">' + langsw + '</div></div>\n'
    + '<main class="pd">\n<nav class="pd__bc" aria-label="' + esc(t.home) + '"><a href="' + (t.pre || "") + '/">' + esc(t.home) + '</a><span aria-hidden="true">/</span><span>' + esc(pg.title) + '</span></nav>\n'
    + '<article class="pd__in" style="grid-template-columns:minmax(0,1fr);max-width:760px"><div class="pd__b"><h1 class="pd__n">' + esc(pg.title) + '</h1><p class="pd__how">' + esc(pg.lead) + '</p><p class="pd__note">' + esc(UPDATED[lang]) + '</p>' + body
    + '<p class="pd__note">' + esc(t.seller) + '</p><div class="lg__nav"><a href="' + t.pre + "/kabinet/" + other + '/">' + esc(t.nav[other]) + '</a><a href="' + t.pre + '/returns/">' + esc(t.nav.returns) + '</a></div></div></article>\n</main>\n'
    + '<footer class="shop-foot"><div class="wrap">' + esc(t.seller) + '</div></footer>\n</body>\n</html>\n';
}

export function handleLegal(request) {
  const url = new URL(request.url);
  const m = url.pathname.match(LEGAL_RE);
  if (!m) return null;
  if (!url.pathname.endsWith("/")) return Response.redirect(url.origin + url.pathname + "/" + url.search, 301);
  const lang = m[1] ? m[1].slice(1) : "ru";
  const body = render(m[2], lang);
  return new Response(request.method === "HEAD" ? null : body, { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300" } });
}

export { render as renderLegal };
