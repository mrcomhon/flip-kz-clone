import type { Locale } from "./ru";

const kk = {
  header: {
    logo: {
      home: "Басты бет",
    },

    burgerMenu: {
      burgerButton: "Мәзірді ашу",
      modalTitle: "Сайт мәзірі",
      closeBurgerButton: "Мәзірді жабу",
    },

    location: {
      city: "Астана",
      address: "Мекенжайды нақтылаңыз",
      mobileAddress: "қала мен жеткізу мекенжайын нақтылаңыз",
    },

    search: {
      placeholder: "FlipClone-дан іздеу: 1 000 000 тауар",
      title: "Іздеу",
      clearButton: "Өрісті тазарту",
    },

    auth: {
      login: "Кіру",
      loginOrRegister: "Кіру / Тіркелу",
      mySection: "Менің бөлімім",
      orders: "Менің тапсырыстарым",
      contacts: "Байланыстар",
      help: "Көмек",
    },

    cart: {
      cartName: "Себет",
      cartEmpty: "бос",
      items_one: "{{count}} тауар",
      items_few: "{{count}} тауар",
      items_many: "{{count}} тауар",
      items_other: "{{count}} тауар",
      withCount_one: "Себет: {{count}} тауар",
      withCount_few: "Себет: {{count}} тауар",
      withCount_many: "Себет: {{count}} тауар",
      withCount_other: "Себет: {{count}} тауар",
    },

    favorite: {
      withCount: "Таңдаулылар: {{count}}",
    },

    menu: {
      catalog: "Каталог",
      discounts: "Жеңілдіктер мен акциялар",
      giftCards: "Сыйлық карталары",
      city: "Астана",
      cart: "Себет",
      favorites: "Таңдаулылар",
      help: "Көмек",
      deliveryMethods: "Жеткізу тәсілдері",
      paymentMethods: "Төлем тәсілдері",
    },
  },

  footer: {
    links: {
      help: "Көмек",
      delivery: "Жеткізу тәсілдері",
      return: "Қайтару",
      gift: "Сыйлық карталары",
      about: "Компания туралы",
      contacts: "Байланыстар",
      job: "Бос орындар",
      orders: "Сәлемдемелерді жіберіңіз",
      business: "Бизнес үшін сатып ал",
      point: "Flip Point-ті ашыңыз",
      seller: "Flip-те сату",
    },

    socials: {
      ariaLabel: "Әлеуметтік желілер",
    },

    download: {
      prompt: "Камераны бағыттап, қосымшаны жүктеңіз",
      googlePlay: "Google Play-ден жүктеп алу",
      appStore: "App Store-дан жүктеп алу",
    },

    copyright: "© 2026 FlipClone — оқу жобасы, Flip.kz-ке қатысы жоқ",
  },

  categories: {
    books: "Кітаптар",
    beauty: "Сұлулық",
    food: "Азық-түлік",
    pets: "Зоотауарлар",
    home: "Үйге арналған тауарлар",
    health: "Денсаулық",
    garden: "Бақ пен бақша",
    kids: "Балалар тауарлары",
    clothes: "Киім, аяқ киім, аксессуарлар",
    office: "Кеңсе тауарлары",
    electronics: "Электроника",
    appliances: "Тұрмыстық техника",
    repair: "Құрылыс және жөндеу",
    auto: "Автотауарлар",
    sport: "Спорт, демалыс және туризм",
  },

  product: {
    notFound: "Ештеңе табылмады",
    loading: "Жүктелуде…",
    error: "Тауарларды жүктеу мүмкін болмады",
    addToFavorites: "Таңдаулыларға қосу: {{name}}",
    price: "Бағасы:",
    oldPrice: "Жеңілдіксіз бағасы:",
    // В казахском одна форма числа, но ключи должны совпадать с русскими.
    rating_one: "Рейтинг {{rating}}/5, {{count}} пікір",
    rating_few: "Рейтинг {{rating}}/5, {{count}} пікір",
    rating_many: "Рейтинг {{rating}}/5, {{count}} пікір",
    rating_other: "Рейтинг {{rating}}/5, {{count}} пікір",
    delivery: "Тегін жеткіземіз:",
    outOfStock: "Қоймада жоқ",
    badges: {
      label: "Тауар белгілері",
      ad: "жарнама",
      new: "жаңа",
      installment: "Бөліп төлеу",
    },
    scrollBack: "Артқа айналдыру",
    scrollForward: "Алға айналдыру",
  },

  homePage: {
    title: "Тауарлар каталогы",
    collections: {
      gifts: "Жаңа жылға сыйлықтар",
      hits: "Сатылым хиттері",
      sale: "Апта жеңілдіктері",
      new: "Жаңа тауарлар",
    },
    allProducts: "Барлық тауарлар",
  },

  productPage: {
    breadcrumbs: "Бөлімдер",
    reviews_one: "{{count}} пікір",
    reviews_few: "{{count}} пікір",
    reviews_many: "{{count}} пікір",
    reviews_other: "{{count}} пікір",
    price: "Бағасы:",
    discountPrice: "Жеңілдікпен бағасы:",
    saving: "Үнемдейсіз:",
    buyBox: "Сатып алу",
    installment: "Бөліп төлеу: {{amount}} × 4 ай",
    installmentHint: "Бүгін 0 ₸, алғашқы төлем алғаннан кейін бір айдан соң",
    onlyLeftDiscount: "Жеңілдікпен тек {{count}} дана",
    onlyLeft: "{{count}} дана қалды",
    inStock: "Қоймада бар",
    outOfStock: "Қоймада жоқ",
    seller: "Сатушы:",
    city: "Астана",
    addToCart: "Себетке қосу",
    goToCart: "Себетке өту",
    sold: "Сатылды: {{count}}",
    help: "Көмек",
    details: "Толық ақпарат",
    similar: "Ұқсас тауарлар",
  },

  quantity: {
    label: "Саны: {{name}}",
    decrease: "Санын азайту",
    increase: "Санын көбейту",
  },

  cartPage: {
    title: "Себет",
    emptyTitle: "Себет бос",
    emptyText: "Сіз әлі ештеңе қоспаған сияқтысыз.",
    emptyHint: "Іріктемелер мен апта жеңілдіктері — басты бетте.",
    emptyLink: "Басты бетке өту",
    remove: "Жою",
    removeLabel: "Себеттен жою: {{name}}",
    summary: "Тапсырысыңыз",
    goods_one: "{{count}} тауар, сомасы",
    goods_few: "{{count}} тауар, сомасы",
    goods_many: "{{count}} тауар, сомасы",
    goods_other: "{{count}} тауар, сомасы",
    discount: "Жеңілдік",
    delivery: "Жеткізу",
    free: "тегін",
    total: "Барлығы",
    checkout: "Тапсырыс беру",
    demoNote: "Оқу жобасы: тапсырыс ешқайда жіберілмейді, ақша алынбайды.",
    orderedTitle: "Тапсырыс рәсімделді",
    orderedText:
      "Тапсырыс нөмірі — {{number}}. Бұл оқу жобасы, сондықтан тапсырыс ешқайда кетпеді, ал себет тазартылды.",
    continue: "Сатып алуды жалғастыру",
  },

  catalogPage: {
    allTitle: "Каталог",
    actionsTitle: "Жеңілдіктер мен акциялар",
    leadersTitle: "Сатылым көшбасшылары",
    filter: "Сүзгі",
    flags: {
      stock: "Қоймада бар",
      new: "Жаңа тауар",
      leader: "Сатылым көшбасшысы",
      discount: "Жеңілдікпен",
      reviews: "Пікірлері бар",
      installment: "0-0-4 бөліп төлеу",
    },
    sections: "Бөлімдер",
    allSections: "Барлық бөлімдер",
    price: "Бағасы",
    from: "бастап",
    to: "дейін",
    applyPrice: "Бағаны қолдану",
    brands: "Бренд",
    sort: "Сұрыптау",
    sorts: {
      popular: "Танымал",
      priceAsc: "Алдымен арзандары",
      priceDesc: "Алдымен қымбаттары",
      discount: "Жеңілдік мөлшері бойынша",
      rating: "Рейтингі жоғары",
      new: "Алдымен жаңалары",
    },
    found_one: "{{count}} тауар",
    found_few: "{{count}} тауар",
    found_many: "{{count}} тауар",
    found_other: "{{count}} тауар",
    empty: "Бұл бөлімде әзірге тауар жоқ",
    emptyFiltered: "Бұл шарттарға ештеңе сәйкес келмеді",
    reset: "Сүзгілерді тазарту",
    showFilters: "Сүзгілер",
    allProducts: "Барлық тауарлар",
  },

  infoPage: {
    nav: "Ақпарат",
    groups: {
      buyers: "Сатып алушыларға",
      company: "Компания",
      partners: "Серіктестерге",
    },
    repository: "GitHub-тағы FlipClone репозиторийі",
  },

  searchPage: {
    title: '"{{query}}" сұрауы бойынша іздеу нәтижелері',
  },

  favoritesPage: {
    empty: "Таңдаулыларда әзірге ештеңе жоқ",
  },
} satisfies Locale;

export default kk;
