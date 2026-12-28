/* Усі дані магазину в одному місці. Змінюйте тут, а не в index.html. */
window.SHOP = {
  // Назва бренду. Після заміни оновиться скрізь на сторінці.
  brand: "SkiCheeks™",

  // true  - порожні блоки (відгуки, залишок) видно як пунктирні заготовки.
  // false - порожні блоки приховано. Поставте false перед запуском.
  demo: true,

  // Справжня дата завершення акції. Після неї таймер і рядок про акцію зникнуть.
  saleEndsAt: "2026-12-31T23:59:59+02:00",
  saleEndsLabel: "Акція до 31 грудня!",

  shippingLabel: "Безкоштовна доставка!",
  shippingText: "Безкоштовна доставка · відправка за 1–2 робочі дні · у вас за 5–14 робочих днів",

  // Залишок партії. Вкажіть реальні цифри, і з'явиться шкала.
  stock: { total: 0, sold: 0 },

  // Ціни в гривнях. oldPrice - ціна, за якою товар справді продавався до акції.
  bundles: [
    { id: "solo", pairs: 1, name: "Сольний спуск", text: "Лише ти і твоя впевненість.", price: 3200, oldPrice: 4570 },
    { id: "duo", pairs: 2, name: "Сусід по кріслу", text: "Одні тобі, другі тому, хто поруч на підйомнику.", price: 5490, oldPrice: 9140, ribbon: "Радимо" },
    { id: "quad", pairs: 4, name: "Повне крісло: 4-та пара в подарунок", text: "Чотири місця, чотири пари й дуже довгий підйом для тих, хто позаду.", price: 9600, oldPrice: 18280, tag: "Найвигідніше" }
  ],
  defaultBundle: "duo",

  colors: [
    { id: "pink", name: "Гарячий рожевий", image: "assets/images/IMG_9007.JPG" },
    { id: "lime", name: "Неоновий лайм", image: "assets/images/IMG_9008.JPG" },
    { id: "stars", name: "Зірки та смуги", image: "assets/images/IMG_9009.JPG" }
  ],
  sizes: ["S", "M", "L", "XL", "XXL"],

  gallery: [
    { src: "assets/images/IMG_9007.JPG", alt: "Лижні штани з рожевим принтом, вигляд ззаду" },
    { src: "assets/images/IMG_9008.JPG", alt: "Лижні штани з лаймовим принтом, вигляд ззаду" },
    { src: "assets/images/IMG_9009.JPG", alt: "Лижні штани з принтом «Зірки та смуги», вигляд ззаду" },
    { src: "assets/images/IMG_9010.JPG", alt: "Рожевий принт з чорною курткою" },
    { src: "assets/images/IMG_9011.JPG", alt: "Лаймовий принт з бірюзовою курткою" },
    { src: "assets/images/IMG_9012.JPG", alt: "Принт «Зірки та смуги» з оливковою курткою" },
    { src: "assets/images/size-guide-uk.svg", alt: "Таблиця розмірів у сантиметрах і кілограмах", id: "sizes" },
    { src: "assets/images/IMG_9014.JPG", alt: "Рожевий принт зблизька біля підйомника" },
    { src: "assets/images/IMG_9015.JPG", alt: "Три кольори штанів на стійці в магазині" },
    { src: "assets/images/IMG_9016.JPG", alt: "Принт «Зірки та смуги» зблизька" },
    { src: "assets/images/IMG_9017.JPG", alt: "Лаймовий принт зблизька на терасі" },
    { src: "assets/images/IMG_9018.JPG", alt: "Штани з рожевим принтом на тлі гір" },
    { src: "assets/images/IMG_9019.JPG", alt: "Три пари штанів на дерев'яному столі" },
    { src: "assets/images/IMG_9020.JPG", alt: "Розпакування посилки зі штанами" }
  ],

  // Відгуки лежать окремо: assets/js/reviews.js
  reviews: [],

  // Посилання на оплату або оформлення (WayForPay, LiqPay, Shopify тощо).
  checkoutUrl: "",

  contacts: { phone: "", email: "", instagram: "" },
  payments: ["Visa", "Mastercard", "Apple Pay", "Google Pay"]
};
