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
      cartNumber: "2 тауар",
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

  badge: {
    all: "Барлығы",
    lego: "Lego",
    clothes: "Киім",
    extra: "Әртүрлі",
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

  searchPage: {
    title: '"{{query}}" сұрауы бойынша іздеу нәтижелері',
  },

  favoritesPage: {
    empty: "Таңдаулыларда әзірге ештеңе жоқ",
  },
} satisfies Locale;

export default kk;
