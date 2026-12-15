const ru = {
  header: {
    logo: {
      home: "Главная страница",
    },

    burgerMenu: {
      burgerButton: "Открыть меню",
      modalTitle: "Меню сайта",
      closeBurgerButton: "Закрыть меню",
    },

    location: {
      city: "Астана",
      address: "Уточните адрес",
      mobileAddress: "уточните город и адрес доставки",
    },

    search: {
      placeholder: "Поиск на FlipClone: 1 000 000 товаров",
      title: "Поиск",
      clearButton: "Очистить поле",
    },

    auth: {
      login: "Войти",
      loginOrRegister: "Войти / Регистрация",
      mySection: "Мой раздел",
      orders: "Мои заказы",
      contacts: "Контакты",
      help: "Помощь",
    },

    cart: {
      cartName: "Корзина",
      cartNumber: "2 товара",
    },

    favorite: {
      withCount: "Избранное: {{count}}",
    },

    menu: {
      catalog: "Каталог",
      discounts: "Скидки и акции",
      giftCards: "Подарочные карты",
      city: "Астана",
      cart: "Корзина",
      favorites: "Избранное",
      help: "Помощь",
      deliveryMethods: "Способы доставки",
      paymentMethods: "Способы оплаты",
    },
  },

  footer: {
    links: {
      help: "Помощь",
      delivery: "Способы доставки",
      return: "Возврат",
      gift: "Подарочные карты",
      about: "О компании",
      contacts: "Контакты",
      job: "Вакансии",
      orders: "Отправляй посылки",
      business: "Покупай для бизнеса",
      point: "Открой Flip Point",
      seller: "Продавай на Flip",
    },

    socials: {
      ariaLabel: "Социальные сети",
    },

    download: {
      prompt: "Наведите камеру — скачайте приложение",
      googlePlay: "Скачать в Google Play",
      appStore: "Скачать в App Store",
    },

    copyright: "© 2026 FlipClone — учебный проект, не связан с Flip.kz",
  },

  badge: {
    all: "Все",
    lego: "Lego",
    clothes: "Одежда",
    extra: "Разное",
  },

  categories: {
    books: "Книги",
    beauty: "Красота",
    food: "Продукты",
    pets: "Зоотовары",
    home: "Товары для дома",
    health: "Здоровье",
    garden: "Сад и огород",
    kids: "Детские товары",
    clothes: "Одежда, обувь, аксессуары",
    office: "Канцтовары",
    electronics: "Электроника",
    appliances: "Бытовая техника",
    repair: "Строительство и ремонт",
    auto: "Автотовары",
    sport: "Спорт, отдых и туризм",
  },

  product: {
    notFound: "Ничего не найдено",
    loading: "Загрузка…",
    error: "Не удалось загрузить товары",
    addToFavorites: "Добавить в избранное: {{name}}",
    price: "Цена:",
    oldPrice: "Цена без скидки:",
    rating_one: "Рейтинг {{rating}} из 5, {{count}} отзыв",
    rating_few: "Рейтинг {{rating}} из 5, {{count}} отзыва",
    rating_many: "Рейтинг {{rating}} из 5, {{count}} отзывов",
    rating_other: "Рейтинг {{rating}} из 5, {{count}} отзыва",
    delivery: "Доставим бесплатно",
    outOfStock: "Нет в наличии",
    badges: {
      label: "Метки товара",
      ad: "реклама",
      new: "новинка",
      installment: "Рассрочка",
    },
    scrollBack: "Прокрутить назад",
    scrollForward: "Прокрутить вперёд",
  },

  homePage: {
    title: "Каталог товаров",
    collections: {
      gifts: "Подарки к Новому году",
      hits: "Хиты продаж",
      sale: "Скидки недели",
      new: "Новинки",
    },
    allProducts: "Все товары",
  },

  searchPage: {
    title: 'Результаты поиска по запросу: "{{query}}"',
  },

  favoritesPage: {
    empty: "В избранном пока ничего нет",
  },
};

export type Locale = typeof ru;
export default ru;
