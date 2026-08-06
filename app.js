/* ============================================================
   SushiOki – Main App JS  v2
   ============================================================ */
'use strict';

// ============================================================
// I18N – 3 language support
// ============================================================
const TRANSLATIONS = {
  az: {
    nav_home: 'Ana Səhifə',
    nav_menu: 'Menyu',
    nav_gallery: 'Qalereya',
    nav_reservation: 'Rezervasiya',
    nav_vacancies: 'Vakansiyalar',
    nav_faq: 'FAQ',
    back: 'Geri',
    cart_title: 'Səbət',
    cart_empty: 'Səbət boşdur',
    cart_total: 'Cəmi:',
    cart_order: 'Sifariş et',
    add_cart: 'Səbətə əlavə et',
    hero_title: 'Ən dadlı Yapon mətbəxi',
    hero_sub: 'Bakıda ən keyfiyyətli sushi təcrübəsi',
    hero_menu_btn: 'Menyuya bax',
    hero_reserve_btn: 'Rezervasiya et',
    about_tag: 'Haqqımızda',
    about_title: 'SushiOki – Yapon Mətbəxinin Ünvanı',
    about_p1: 'SushiOki olaraq biz Bakıda ən keyfiyyətli Yapon mətbəxini təqdim etməkdən qürur duyuruq. Hər rolumuz təzə, ekoloji təmiz inqrediyentlərlə hazırlanır.',
    about_p2: 'Peşəkar aşpazlarımız Yapon ənənəvi texnikalarını müasir lezzətlərlə birləşdirərək sizə unutulmaz bir dadlanma təcrübəsi yaşadır.',
    about_p3: '2020-ci ildən fəaliyyət göstərən restoranımız müştərilərinin məmnuniyyətini həmişə ön planda tutur.',
    stat_exp: 'İl Təcrübə',
    stat_menu: 'Menyu Maddəsi',
    stat_cust: 'Məmnun Müştəri',
    hours_tag: 'İş Saatları',
    hours_title: 'Bizi nə vaxt ziyarət edə bilərsiniz?',
    hours_weekday: 'Bazar ertəsi – Cümə',
    hours_sat: 'Şənbə',
    hours_sun: 'Bazar',
    contact_tag: 'Əlaqə',
    contact_title: 'Bizimlə Əlaqə Saxlayın',
    contact_addr_title: 'Ünvan',
    contact_addr: 'Bakı, Azərbaycan',
    res_info_title: 'Masanızı rezerv edin',
    res_info_desc: 'Xüsusi anlarınızı bizimlə keçirin. Rezervasiya üçün formu doldurun, sizinlə əlaqə saxlayacağıq.',
    res_feat1: 'Pulsuz rezervasiya',
    res_feat2: '24 saat əvvəl ləğv mümkündür',
    res_feat3: 'Xüsusi tədbirlər üçün özel menyu',
    res_name: 'Ad Soyad',
    res_name_ph: 'Adınızı daxil edin',
    res_phone: 'Telefon Nömrəsi',
    res_guests: 'Nəfər sayı',
    res_date: 'Tarix',
    res_time: 'Saat',
    res_note: 'Qeyd (İstəyə bağlı)',
    res_note_ph: 'Xüsusi istəkləriniz...',
    res_submit: 'WhatsApp ilə Rezerv et',
    gal1: 'Restoranımız', gal3: 'Giriş', gal4: 'Xüsusi Set', gal5: 'İnteryerımiz', gal6: 'Lezzetli Seçimlər',
    vac_intro: 'SushiOki ailəsinə qoşulmaq istəyirsiniz? Açıq vakansiyalarımıza baxın!',
    faq_q1: 'Çatdırılma xidmətiniz var mı?',
    faq_a1: 'Bəli, Bakı daxilindəki bütün ünvanlara çatdırılma xidmətimiz mövcuddur. Minimum sifariş məbləği 15 AZN-dir. Çatdırılma müddəti 30-60 dəqiqə arasında dəyişir.',
    faq_q2: 'Rezervasiyanı necə etmək olar?',
    faq_a2: 'Rezervasiya bölməmizdən formu doldurub WhatsApp üzərindən bizə göndərə bilərsiniz. Həmçinin birbaşa +994 55 940 60 18 nömrəsinə zəng və ya mesaj edə bilərsiniz.',
    faq_q3: 'Vegetarian seçimləriniz var mı?',
    faq_a3: 'Bəli! Menyumuzda vegetarian dostlar üçün xüsusi hazırlanmış rollər mövcuddur. Avokado, xiyar, krem pendir əsaslı rollərımiz çox bəyənilir.',
    faq_q4: 'Sifarişimi necə ləğv edə bilərəm?',
    faq_a4: 'Sifarişi hazırlanmağa başlamazdan əvvəl WhatsApp üzərindən ləğv edə bilərsiniz. Hazırlanmağa başladıqdan sonra sifarişin ləğvi mümkün deyil.',
    faq_q5: 'Ödəniş üsullarınız nələrdir?',
    faq_a5: 'Nağd ödəniş, bank kartı (Visa, Mastercard) və bank köçürməsi qəbul edirik. Online sifarişlər üçün çatdırılmada ödəniş imkanı mövcuddur.',
    faq_q6: 'Sushi təzə hazırlanırmı?',
    faq_a6: 'Bütün məhsullarımız hər gün təzə hazırlanır. Yalnız ən keyfiyyətli, təzə inqrediyentlər istifadə edirik. Həlledici balic, avokado, qırmızı kürü hamısı günlük gətirilir.',
    faq_q7: 'Uşaqlar üçün menyu var mı?',
    faq_a7: 'Bəli, uşaqlar üçün sadə inqrediyentlərdən ibarət xüsusi rollərımiz mövcuddur. Aşpazımız uşaqların zövqünə uyğun xüsusi kombinasiyalar hazırlaya bilər.',
    faq_q8: 'Hədiyyə sertifikatı var mı?',
    faq_a8: 'Bəli! SushiOki hədiyyə sertifikatları mövcuddur. Sevdiklərinizə özünəməxsus bir hədiyyə vermək üçün bizimlə WhatsApp üzərindən əlaqə saxlayın.',
    toast_added: 'səbətə əlavə edildi',
    toast_fill: 'Zəhmət olmasa bütün vacib sahələri doldurun',
    order_msg_header: '🍣 *SushiOki Sifarişim*\n\n',
    order_msg_total: '💰 *Cəmi: {total} AZN*\n\nÜnvanımı bildirəcəm.',
    res_msg_header: '📅 *SushiOki Rezervasiya*\n\n',
    res_msg_name: '👤 *Ad Soyad:*',
    res_msg_phone: '📞 *Telefon:*',
    res_msg_guests: '👥 *Nəfər sayı:*',
    res_msg_date: '📆 *Tarix:*',
    res_msg_time: '🕐 *Saat:*',
    res_msg_note: '📝 *Qeyd:*',
    res_msg_thanks: '\nRezervam üçün təşəkkür edirəm!',
    vac_apply_msg: 'Salam! SushiOki restoranının *{title}* vakansiyasına müraciət etmək istəyirəm. Daha ətraflı məlumat ala bilərəmmi?',
    vac_detail: 'Ətraflı bax',
    vac_req: 'Tələblər',
    vac_resp: 'Vəzifə Öhdəlikləri',
    vac_ben: 'Təklif Etdiklərimiz',
    vac_apply_btn: 'Müraciət et – WhatsApp',
  },
  ru: {
    nav_home: 'Главная',
    nav_menu: 'Меню',
    nav_gallery: 'Галерея',
    nav_reservation: 'Бронирование',
    nav_vacancies: 'Вакансии',
    nav_faq: 'FAQ',
    back: 'Назад',
    cart_title: 'Корзина',
    cart_empty: 'Корзина пуста',
    cart_total: 'Итого:',
    cart_order: 'Оформить заказ',
    add_cart: 'В корзину',
    hero_title: 'Лучшая японская кухня',
    hero_sub: 'Лучший опыт суши в Баку',
    hero_menu_btn: 'Смотреть меню',
    hero_reserve_btn: 'Забронировать',
    about_tag: 'О нас',
    about_title: 'SushiOki – Адрес японской кухни',
    about_p1: 'В SushiOki мы гордимся тем, что предлагаем лучшую японскую кухню в Баку. Каждый ролл готовится из свежих, экологически чистых ингредиентов.',
    about_p2: 'Наши профессиональные повара сочетают традиционные японские техники с современными вкусами, создавая незабываемые гастрономические впечатления.',
    about_p3: 'Наш ресторан работает с 2020 года и всегда ставит удовлетворение клиентов на первое место.',
    stat_exp: 'Лет опыта',
    stat_menu: 'Позиций меню',
    stat_cust: 'Довольных клиентов',
    hours_tag: 'Часы работы',
    hours_title: 'Когда вы можете нас посетить?',
    hours_weekday: 'Понедельник – Пятница',
    hours_sat: 'Суббота',
    hours_sun: 'Воскресенье',
    contact_tag: 'Контакты',
    contact_title: 'Свяжитесь с нами',
    contact_addr_title: 'Адрес',
    contact_addr: 'Баку, Азербайджан',
    res_info_title: 'Забронируйте столик',
    res_info_desc: 'Проведите особые моменты с нами. Заполните форму, и мы свяжемся с вами.',
    res_feat1: 'Бесплатное бронирование',
    res_feat2: 'Отмена возможна за 24 часа',
    res_feat3: 'Специальное меню для мероприятий',
    res_name: 'Имя Фамилия',
    res_name_ph: 'Введите ваше имя',
    res_phone: 'Номер телефона',
    res_guests: 'Количество человек',
    res_date: 'Дата',
    res_time: 'Время',
    res_note: 'Примечание (необязательно)',
    res_note_ph: 'Ваши особые пожелания...',
    res_submit: 'Забронировать через WhatsApp',
    gal1: 'Наш ресторан', gal3: 'Вход', gal4: 'Особый сет', gal5: 'Интерьер', gal6: 'Вкусный выбор',
    vac_intro: 'Хотите присоединиться к семье SushiOki? Посмотрите наши вакансии!',
    faq_q1: 'Есть ли у вас доставка?',
    faq_a1: 'Да, у нас есть доставка по всему Баку. Минимальная сумма заказа — 15 AZN. Время доставки — 30–60 минут.',
    faq_q2: 'Как сделать бронирование?',
    faq_a2: 'Вы можете заполнить форму в разделе «Бронирование» и отправить нам через WhatsApp. Также можно позвонить или написать на номер +994 55 940 60 18.',
    faq_q3: 'Есть ли у вас вегетарианские варианты?',
    faq_a3: 'Да! В нашем меню есть специальные роллы для вегетарианцев. Роллы на основе авокадо, огурца и сливочного сыра очень популярны.',
    faq_q4: 'Как отменить заказ?',
    faq_a4: 'Вы можете отменить заказ через WhatsApp до начала его приготовления. После начала приготовления отмена невозможна.',
    faq_q5: 'Какие у вас способы оплаты?',
    faq_a5: 'Принимаем наличные, банковские карты (Visa, Mastercard) и банковские переводы. Для онлайн-заказов доступна оплата при доставке.',
    faq_q6: 'Суши готовятся свежими?',
    faq_a6: 'Все наши продукты готовятся ежедневно свежими. Мы используем только самые качественные ингредиенты. Рыба, авокадо, красная икра — всё привозится ежедневно.',
    faq_q7: 'Есть ли детское меню?',
    faq_a7: 'Да, у нас есть специальные роллы с простыми ингредиентами для детей. Наш повар может приготовить специальные комбинации по вкусу детей.',
    faq_q8: 'Есть ли подарочные сертификаты?',
    faq_a8: 'Да! Подарочные сертификаты SushiOki доступны. Свяжитесь с нами через WhatsApp, чтобы сделать особый подарок своим близким.',
    toast_added: 'добавлен в корзину',
    toast_fill: 'Пожалуйста, заполните все обязательные поля',
    order_msg_header: '🍣 *Мой заказ SushiOki*\n\n',
    order_msg_total: '💰 *Итого: {total} AZN*\n\nСообщу адрес.',
    res_msg_header: '📅 *Бронирование SushiOki*\n\n',
    res_msg_name: '👤 *Имя Фамилия:*',
    res_msg_phone: '📞 *Телефон:*',
    res_msg_guests: '👥 *Человек:*',
    res_msg_date: '📆 *Дата:*',
    res_msg_time: '🕐 *Время:*',
    res_msg_note: '📝 *Примечание:*',
    res_msg_thanks: '\nСпасибо за бронирование!',
    vac_apply_msg: 'Здравствуйте! Хочу откликнуться на вакансию *{title}* в ресторане SushiOki. Могу получить подробную информацию?',
    vac_detail: 'Подробнее',
    vac_req: 'Требования',
    vac_resp: 'Обязанности',
    vac_ben: 'Что мы предлагаем',
    vac_apply_btn: 'Откликнуться – WhatsApp',
  },
  en: {
    nav_home: 'Home',
    nav_menu: 'Menu',
    nav_gallery: 'Gallery',
    nav_reservation: 'Reservation',
    nav_vacancies: 'Vacancies',
    nav_faq: 'FAQ',
    back: 'Back',
    cart_title: 'Cart',
    cart_empty: 'Cart is empty',
    cart_total: 'Total:',
    cart_order: 'Place Order',
    add_cart: 'Add to Cart',
    hero_title: 'The Best Japanese Cuisine',
    hero_sub: 'The finest sushi experience in Baku',
    hero_menu_btn: 'View Menu',
    hero_reserve_btn: 'Make Reservation',
    about_tag: 'About Us',
    about_title: 'SushiOki – The Home of Japanese Cuisine',
    about_p1: 'At SushiOki, we take pride in offering the finest Japanese cuisine in Baku. Every roll is prepared with fresh, eco-friendly ingredients.',
    about_p2: 'Our professional chefs combine traditional Japanese techniques with modern flavors to create an unforgettable dining experience.',
    about_p3: 'Operating since 2020, our restaurant always puts customer satisfaction first.',
    stat_exp: 'Years Experience',
    stat_menu: 'Menu Items',
    stat_cust: 'Happy Customers',
    hours_tag: 'Working Hours',
    hours_title: 'When can you visit us?',
    hours_weekday: 'Monday – Friday',
    hours_sat: 'Saturday',
    hours_sun: 'Sunday',
    contact_tag: 'Contact',
    contact_title: 'Get in Touch',
    contact_addr_title: 'Address',
    contact_addr: 'Baku, Azerbaijan',
    res_info_title: 'Reserve Your Table',
    res_info_desc: 'Spend your special moments with us. Fill out the form and we will contact you.',
    res_feat1: 'Free reservation',
    res_feat2: 'Cancellation possible 24 hours in advance',
    res_feat3: 'Special menu for events',
    res_name: 'Full Name',
    res_name_ph: 'Enter your name',
    res_phone: 'Phone Number',
    res_guests: 'Number of Guests',
    res_date: 'Date',
    res_time: 'Time',
    res_note: 'Note (Optional)',
    res_note_ph: 'Your special requests...',
    res_submit: 'Reserve via WhatsApp',
    gal1: 'Our Restaurant', gal3: 'Entrance', gal4: 'Special Set', gal5: 'Our Interior', gal6: 'Delicious Selection',
    vac_intro: 'Want to join the SushiOki family? Check out our open vacancies!',
    faq_q1: 'Do you offer delivery?',
    faq_a1: 'Yes, we deliver to all addresses within Baku. Minimum order is 15 AZN. Delivery time is 30–60 minutes.',
    faq_q2: 'How to make a reservation?',
    faq_a2: 'Fill out the form in the Reservation section and send it via WhatsApp. You can also call or message us at +994 55 940 60 18.',
    faq_q3: 'Do you have vegetarian options?',
    faq_a3: 'Yes! Our menu features specially prepared rolls for vegetarians. Avocado, cucumber, and cream cheese based rolls are very popular.',
    faq_q4: 'How can I cancel my order?',
    faq_a4: 'You can cancel through WhatsApp before preparation begins. Cancellation is not possible once preparation has started.',
    faq_q5: 'What payment methods do you accept?',
    faq_a5: 'We accept cash, bank cards (Visa, Mastercard) and bank transfers. Pay on delivery is available for online orders.',
    faq_q6: 'Is the sushi made fresh?',
    faq_a6: 'All our products are made fresh daily. We use only the finest, freshest ingredients. Fish, avocado, and red caviar are all brought in daily.',
    faq_q7: 'Do you have a kids menu?',
    faq_a7: 'Yes, we have special rolls with simple ingredients for children. Our chef can prepare special combinations suited to kids\' tastes.',
    faq_q8: 'Do you have gift certificates?',
    faq_a8: 'Yes! SushiOki gift certificates are available. Contact us via WhatsApp to give a unique gift to your loved ones.',
    toast_added: 'added to cart',
    toast_fill: 'Please fill in all required fields',
    order_msg_header: '🍣 *My SushiOki Order*\n\n',
    order_msg_total: '💰 *Total: {total} AZN*\n\nI will provide my address.',
    res_msg_header: '📅 *SushiOki Reservation*\n\n',
    res_msg_name: '👤 *Full Name:*',
    res_msg_phone: '📞 *Phone:*',
    res_msg_guests: '👥 *Guests:*',
    res_msg_date: '📆 *Date:*',
    res_msg_time: '🕐 *Time:*',
    res_msg_note: '📝 *Note:*',
    res_msg_thanks: '\nThank you for your reservation!',
    vac_apply_msg: 'Hello! I would like to apply for the *{title}* position at SushiOki restaurant. Could I get more information?',
    vac_detail: 'View Details',
    vac_req: 'Requirements',
    vac_resp: 'Responsibilities',
    vac_ben: 'What We Offer',
    vac_apply_btn: 'Apply – WhatsApp',
  }
};

let currentLang = 'az';

function t(key) {
  return TRANSLATIONS[currentLang][key] || TRANSLATIONS['az'][key] || key;
}

function applyTranslations() {
  // text content
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (val) el.textContent = val;
  });
  // placeholder
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    const val = t(key);
    if (val) el.placeholder = val;
  });
  // update html lang attr
  document.documentElement.lang = currentLang;
  // re-render dynamic content
  renderMenu(currentCategory);
  renderVacancies();
  updateCartUI();
}

function initLangSwitcher() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const lang = this.dataset.lang;
      if (lang === currentLang) return;
      currentLang = lang;
      // sync all lang buttons
      document.querySelectorAll('.lang-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.lang === lang);
      });
      applyTranslations();
    });
  });
}

// ============================================================
// DATA
// ============================================================
const WHATSAPP_NUMBER = '994559406018';

const MENU_DATA = {
  rolls: {
    label: 'Rolls',
    items: [
      { id: 'r1', name: 'Philadelphia Roll', desc: 'Klassik Philadelphia rolu – qırmızı balıq, krem pendir, avokado, xiyar.', fullDesc: 'Philadelphia rolu Amerikanın ən məşhur sushi növüdür. Təzə somon balığı, kremli Philadelphia pendir, yetişmiş avokado və xırtıldayan xiyarın mükəmməl uyumu. Nori yarpağına sarılaraq hazırlanır.', price: 12.50, tags: ['🐟 Somon', '🥑 Avokado', '🧀 Krem Pendir'], badge: 'Popular' },
      { id: 'r2', name: 'California Roll', desc: 'Xarici yönümlü roll – xərçəng əti, avokado, xiyar, tobiko kürü.', fullDesc: 'California roll Qərbin ən sevdiyi sushi növüdür. Surimi xərçəng əti, kremli avokado, xırtıldayan xiyar. Üstü portağal tobiko kürü ilə bəzəli. İçdən açıq şəkildə hazırlanır.', price: 11.00, tags: ['🦀 Xərçəng', '🥑 Avokado', '🟠 Tobiko'], badge: 'Classic' },
      { id: 'r3', name: 'Salmon Roll', desc: 'Sadə amma zəngin lezzet – təzə somon, pirinc, nori.', fullDesc: 'Salmon Roll – saf somon lezzetini sevənlər üçün ideal seçim. Günlük gətirilən somon balığı nazik dilimlənir, Yapon pirinci ilə birlikdə nori yarpağına sarılır. Soya sousu ilə servis edilir.', price: 10.00, tags: ['🐟 Somon', '🍚 Pirinc', '🌿 Nori'], badge: null }
    ]
  },
  luxury: {
    label: 'Luxury Rolls',
    items: [
      { id: 'lx1', name: 'Dragon Roll', desc: 'Üstündə nazik avokado dilimləri olan premium roll. İçi – karides tempura, xiyar.', fullDesc: 'Dragon Roll – əjdahaya bənzəyən görünüşü ilə diqqət çəkən premium roll. Üzəri avtentik avokado dilimləri ilə örtülür. İçərisindəki karides tempura xırtıldayan bir toxuma verir. Unagi sousu ilə servis edilir.', price: 18.90, tags: ['🦐 Karides', '🥑 Avokado', '🐟 Unagi Sous'], badge: 'Premium' },
      { id: 'lx2', name: 'Rainbow Roll', desc: 'Rəngbərəng görünüşlü luxuri roll – müxtəlif balıq növləri üstündə.', fullDesc: 'Rainbow Roll – vizual bir şah əsər. California rollunun üzərinə fərqli rəngli balıq dilimləri yerləşdirilir: tuna, somon, xaç balığı. Hər bir loqma fərqli dad verir.', price: 21.00, tags: ['🌈 Mix Balıq', '🦀 Xərçəng', '🥑 Avokado'], badge: 'Luxury' }
    ]
  },
  hot: {
    label: 'Hot Rolls',
    items: [
      { id: 'h1', name: 'Spicy Tuna Roll', desc: 'Isti, cəsur lezzet – ton balığı, spicy mayo, xiyar, fıstıq.', fullDesc: 'Spicy Tuna Roll – güclü dad axtaranlar üçün ideal seçim. Əsas ingredient olan ton balığı əl ilə doğranır və özəl spicy mayo sousu ilə qarışdırılır. Üstü sriracha ilə bəzədilir.', price: 14.00, tags: ['🐟 Ton Balığı', '🌶 Spicy Mayo', '🥒 Xiyar'], badge: '🔥 Hot' },
      { id: 'h2', name: 'Volcano Roll', desc: 'Alovlu lezzet – baked somon, spicy sousu, xırtıldayan toppinqlər.', fullDesc: 'Volcano Roll – tam olaraq adından göründüyü kimi. Baked somon, kremalı spicy sous, üstü sriracha damcıları ilə bəzəli. Hər loqmada ağzınızda partlayış hiss edəcəksiniz.', price: 16.00, tags: ['🌋 Spicy', '🐟 Baked Somon', '🔥 Sriracha'], badge: '🌋 Volcano' }
    ]
  },
  maki: {
    label: 'Maki Rolls',
    items: [
      { id: 'm1', name: 'Cucumber Maki', desc: 'Klassik Yapon makisi – sadə, təmiz lezzet. Xiyar və pirinc.', fullDesc: 'Cucumber Maki – Yapon mətbəxinin ən klassik forması. Sadəliyi ilə büyüləyir. Nori yarpağına bükülmüş xırtıldayan xiyar və yapışqan Yapon pirinci. Vegetarian dostlar üçün ideal.', price: 8.50, tags: ['🥒 Xiyar', '🍚 Yapon Pirinci', '🌿 Nori'], badge: 'Vegan' },
      { id: 'm2', name: 'Tuna Maki', desc: 'Ton balığı dolu Yapon makisi – ənənəvi resept.', fullDesc: 'Tuna Maki – Yapon restoranlarının ən klassik maki növü. Təzə ton balığı, yapışqan Yapon pirinci, nori yarpağı. Soya sousu, vasabi, zəncəfil ilə birlikdə servis edilir.', price: 9.00, tags: ['🐟 Tuna', '🍚 Pirinc', '🌿 Nori'], badge: 'Traditional' }
    ]
  },
  baked: {
    label: 'Baked Rolls',
    items: [
      { id: 'b1', name: 'Baked Salmon Roll', desc: 'Fırında bişirilmiş somon roll. Üstü qızardılmış tobiko kürü ilə.', fullDesc: 'Baked Salmon Roll – isti və kremli bir sushi təcrübəsi. Somon balığı krem pendir ilə qarışdırılır, roll halına gətirilir və fırında altın rənginə qədər qızardılır. Üstü tobiko kürü və spicy mayo ilə bəzədilir.', price: 16.50, tags: ['🐟 Somon', '🔥 Fırında', '🧀 Krem Pendir'], badge: 'Baked' },
      { id: 'b2', name: 'Baked Crab Roll', desc: 'Fırında bişirilmiş xərçəng rolu – kremli ve xoş ətirli.', fullDesc: 'Baked Crab Roll – isti xərçəng ətinin kremalı doyumluluğu. Surimi xərçəng əti, krem pendir, xiyar, üstü qızardılmış mayonez sousu. Fırında hazırlandıqdan sonra tobiko kürü ilə bəzədilir.', price: 15.00, tags: ['🦀 Xərçəng', '🔥 Fırında', '🧀 Mayonez'], badge: 'Baked' }
    ]
  },
  sets: {
    label: 'Sets',
    items: [
      { id: 's1', name: 'Mix Set 32', desc: '32 ədəd müxtəlif roll dəsti – yığıncaq süfrəsi üçün ideal seçim.', fullDesc: 'Mix Set 32 – SushiOkinin ən populyar dəsti. 32 ədəd müxtəlif roll birləşmə halındadır: Philadelphia, California, Spicy Tuna, Baked Salmon. Qohumlarınızla və ya iş yoldaşlarınızla bölüşmək üçün mükəmməl.', price: 42.00, tags: ['32 ədəd', '4 növ roll', '👨‍👩‍👧 2-4 nəfər'], badge: 'Bestseller' },
      { id: 's2', name: 'Party Set 50', desc: '50 ədəd böyük dəst – şirkət tədbirləri üçün.', fullDesc: 'Party Set 50 – böyük yığıncaqlar üçün hazırlanmış möhtəşəm dəst. 50 ədəd müxtəlif roll: Philadelphia, Dragon, Rainbow, Spicy Tuna, California, Cucumber Maki. 4-8 nəfər üçün idealdır.', price: 65.00, tags: ['50 ədəd', '6 növ roll', '🎉 4-8 nəfər'], badge: 'Party' }
    ]
  },
  nigiri: {
    label: 'Nigiri',
    items: [
      { id: 'n1', name: 'Somon Nigiri', desc: 'Klassik Yapon nigiris – əl ilə şəkilləndirən pirinc üzərindəki təzə somon.', fullDesc: 'Nigiri sushinin ən saf formasıdır – əl ilə şəkillendirilmiş Yapon pirinci üzərinə diqqətlə yerləşdirilmiş təzə somon dilimi. Heç bir əlavə olmadan balığın əsl lezzetini hiss etmək üçün ideal.', price: 9.50, tags: ['🐟 Somon', '🍚 Yapon Pirinci', '✋ Əl ilə'], badge: 'Traditional' },
      { id: 'n2', name: 'Tuna Nigiri', desc: 'Ton balığı nigiris – ənənəvi Yapon üsulu ilə hazırlanmış.', fullDesc: 'Tuna Nigiri – saf ton balığı lezzetini yaşatmaq üçün hazırlanmış. Günlük gətirilən ton balığı nazik dilimlənir, əl ilə şəkillendirilmiş yapışqan pirinc üzərinə nazikçə yerləşdirilir.', price: 9.00, tags: ['🐟 Tuna', '🍚 Pirinc', '✋ Əl ilə'], badge: 'Traditional' }
    ]
  }
};

const VACANCIES_DATA = [
  { id: 'v1', title: 'Sushi Aşpazı', type: 'full-time', typeLabel: 'Tam ştat', department: 'Mətbəx', salary: '600–900 AZN', requirements: ['Sushi hazırlama təcrübəsi (minimum 1 il)', 'Yapon mətbəxi bilgisi', 'Gigiyena normalarına riayət', 'Komanda ilə işləmə qabiliyyəti'], responsibilities: ['Sushi rollərinin hazırlanması', 'İnqrediyentlərin keyfiyyətinin yoxlanması', 'İş yerinin səliqəli saxlanması', 'Sifarişlərin vaxtında hazırlanması'], benefits: ['Korporativ yemək', 'Stabil maaş', 'Peşəkar inkişaf imkanı'], icon: 'fa-utensils', desc: 'Sushi rollər hazırlamaqda təcrübəli aşpaz axtarılır.' },
  { id: 'v2', title: 'Ofisiant', type: 'part-time', typeLabel: 'Part-time', department: 'Xidmət', salary: '400–600 AZN', requirements: ['Xidmət sahəsində təcrübə arzulanır', 'Azərbaycan və Rus dili', 'Gülərüz və ünsiyyətcil', 'Müştəri məmnuniyyəti prinsipi'], responsibilities: ['Müştəriləri qarşılamaq', 'Sifarişləri qəbul etmək', 'Masaları hazırlamaq', 'Ödəniş əməliyyatları'], benefits: ['Çevik iş qrafiki', 'Çaylar sizin', 'Korporativ forma'], icon: 'fa-concierge-bell', desc: 'Gülərüz və işgüzar ofisiant axtarılır.' },
  { id: 'v3', title: 'Kuryər', type: 'part-time', typeLabel: 'Part-time', department: 'Çatdırılma', salary: '500–750 AZN', requirements: ['Sürücülük vəsiqəsi (B kateqoriya)', 'Bakı küçələrini bilmək', 'Məsuliyyətli olmaq', 'Fiziki yük qaldırma bacarığı'], responsibilities: ['Sifarişləri müştəriyə çatdırmaq', 'Çatdırılma marşrutlarını optimallaşdırmaq', 'Paketlərin bütövlüyünü qorumaq', 'Müştəri ilə nəzakətli davranmaq'], benefits: ['Yanacaq xərci ödənilir', 'Çevik qrafik', 'Bonus sistem'], icon: 'fa-motorcycle', desc: 'Sürücülük vəsiqəsi olan kuryər axtarılır.' },
  { id: 'v4', title: 'Kassa Operatoru', type: 'full-time', typeLabel: 'Tam ştat', department: 'Satış', salary: '450–550 AZN', requirements: ['Kassa təcrübəsi arzulanır', 'Riyazi düşüncə', 'Diqqətlilik', 'Stressə davamlılıq'], responsibilities: ['Ödənişləri qəbul etmək', 'Gündəlik hesabatlar', 'Online sifarişləri idarə etmək', 'Stok izləmək'], benefits: ['Sabit maaş', 'Korporativ yemək', 'Sosial paket'], icon: 'fa-cash-register', desc: 'Sürətli və dəqiq kassa operatoru axtarılır.' }
];

// ============================================================
// STATE
// ============================================================
let currentPage = 'home';
let homeScrollPosition = 0; // stores home page scroll pos
let cart = [];
let currentCategory = 'rolls';
let currentProductForModal = null;

// ============================================================
// PAGE ROUTING  – back btn ALWAYS goes to home, preserves scroll
// ============================================================
function navigateTo(page) {
  if (page === currentPage) return;

  // If leaving home, save scroll position
  if (currentPage === 'home') {
    homeScrollPosition = window.scrollY;
  }

  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  currentPage = page;

  // If going to home, restore scroll position; otherwise scroll to top
  if (page === 'home') {
    // use rAF so the paint happens first
    requestAnimationFrame(() => {
      window.scrollTo({ top: homeScrollPosition, behavior: 'instant' });
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Update nav active state
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });

  closeMobileMenu();

  if (page === 'menu') renderMenu(currentCategory);
  if (page === 'vacancies') renderVacancies();
}

// Bind nav links
document.querySelectorAll('.nav-link').forEach(el => {
  el.addEventListener('click', function(e) {
    e.preventDefault();
    const pg = this.dataset.page;
    if (pg) navigateTo(pg);
  });
});

// Bind hero buttons
document.querySelectorAll('.btn-primary[data-page], .btn-secondary[data-page]').forEach(el => {
  el.addEventListener('click', function() {
    const pg = this.dataset.page;
    if (pg) navigateTo(pg);
  });
});

// Back buttons – ALWAYS navigate to home
['back-menu', 'back-gallery', 'back-reservation', 'back-faq', 'back-vacancies'].forEach(id => {
  const btn = document.getElementById(id);
  if (btn) btn.addEventListener('click', () => navigateTo('home'));
});

// Logo click → home
document.getElementById('go-home').addEventListener('click', () => navigateTo('home'));

// ============================================================
// HAMBURGER MENU
// ============================================================
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});

function closeMobileMenu() {
  hamburger.classList.remove('open');
  mobileNav.classList.remove('open');
}

// ============================================================
// MENU RENDERING
// ============================================================
function renderMenu(cat) {
  currentCategory = cat;

  document.querySelectorAll('.cat-tab').forEach(btn => {
    const isActive = btn.dataset.cat === cat;
    btn.classList.toggle('active', isActive);
    // scroll active tab into view within wrapper
    if (isActive) {
      requestAnimationFrame(() => btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }));
    }
  });

  const grid = document.getElementById('products-grid');
  const catData = MENU_DATA[cat];
  if (!catData) return;

  const fragment = document.createDocumentFragment();
  catData.items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.id = item.id;
    card.dataset.cat = cat;
    card.innerHTML = `
      <div class="product-img-wrap">
        <img src="images/sushi-plate.jpg" alt="${item.name}" loading="lazy" />
        ${item.badge ? `<span class="product-badge">${item.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <div class="product-name">${item.name}</div>
        <div class="product-desc">${item.desc}</div>
        <div class="product-footer">
          <span class="product-price">${item.price.toFixed(2)} AZN</span>
          <button class="add-btn" aria-label="${t('add_cart')}"><i class="fas fa-plus"></i></button>
        </div>
      </div>`;

    card.addEventListener('click', function(e) {
      if (e.target.closest('.add-btn')) return;
      openProductModal(item.id, cat);
    });
    card.querySelector('.add-btn').addEventListener('click', function(e) {
      e.stopPropagation();
      addToCart(item, cat);
    });
    fragment.appendChild(card);
  });

  grid.innerHTML = '';
  grid.appendChild(fragment);
}

// Category tabs – one-step scroll on click
document.querySelectorAll('.cat-tab').forEach(btn => {
  btn.addEventListener('click', function() {
    renderMenu(this.dataset.cat);
  });
});

// ============================================================
// PRODUCT MODAL
// ============================================================
function openProductModal(id, cat) {
  const item = MENU_DATA[cat]?.items.find(i => i.id === id);
  if (!item) return;

  currentProductForModal = { item, cat };

  document.getElementById('modal-img').src = 'images/sushi-plate.jpg';
  document.getElementById('modal-img').alt = item.name;
  document.getElementById('modal-cat').textContent = MENU_DATA[cat].label;
  document.getElementById('modal-name').textContent = item.name;
  document.getElementById('modal-price').textContent = item.price.toFixed(2) + ' AZN';
  document.getElementById('modal-desc-text').textContent = item.fullDesc || item.desc;

  const detailsEl = document.getElementById('modal-details');
  detailsEl.innerHTML = (item.tags || []).map(tag => `<span class="modal-detail-tag">${tag}</span>`).join('');

  document.getElementById('product-modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

document.getElementById('modal-close').addEventListener('click', closeProductModal);
document.getElementById('product-modal-overlay').addEventListener('click', function(e) {
  if (e.target === this) closeProductModal();
});
document.getElementById('modal-add-cart').addEventListener('click', function() {
  if (currentProductForModal) {
    addToCart(currentProductForModal.item, currentProductForModal.cat);
    closeProductModal();
  }
});
function closeProductModal() {
  document.getElementById('product-modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ============================================================
// VACANCIES
// ============================================================
function renderVacancies() {
  const grid = document.getElementById('vacancies-grid');
  grid.innerHTML = VACANCIES_DATA.map(v => `
    <div class="vacancy-card" data-id="${v.id}">
      <div class="vacancy-header">
        <div class="vacancy-title">${v.title}</div>
        <span class="vacancy-type ${v.type === 'full-time' ? 'full-time' : 'part-time'}">${v.typeLabel}</span>
      </div>
      <div class="vacancy-info">
        <span><i class="fas fa-briefcase"></i> ${v.department}</span>
        <span><i class="fas fa-money-bill-wave"></i> ${v.salary}</span>
      </div>
      <div class="vacancy-desc">${v.desc}</div>
      <div class="vacancy-more"><i class="fas fa-info-circle"></i> ${t('vac_detail')}</div>
    </div>
  `).join('');

  grid.querySelectorAll('.vacancy-card').forEach(card => {
    card.addEventListener('click', function() { openVacancyModal(this.dataset.id); });
  });
}

function openVacancyModal(id) {
  const v = VACANCIES_DATA.find(x => x.id === id);
  if (!v) return;

  document.getElementById('vacancy-modal-body').innerHTML = `
    <div class="vm-top">
      <div class="vm-icon"><i class="fas ${v.icon}"></i></div>
      <div>
        <h3>${v.title}</h3>
        <span class="vacancy-type ${v.type === 'full-time' ? 'full-time' : 'part-time'}">${v.typeLabel}</span>
      </div>
    </div>
    <div class="vm-meta">
      <span class="vm-meta-item"><i class="fas fa-briefcase"></i> ${v.department}</span>
      <span class="vm-meta-item"><i class="fas fa-money-bill-wave"></i> ${v.salary}</span>
    </div>
    <div class="vm-section"><h4>${t('vac_req')}</h4><ul>${v.requirements.map(r => `<li>${r}</li>`).join('')}</ul></div>
    <div class="vm-section"><h4>${t('vac_resp')}</h4><ul>${v.responsibilities.map(r => `<li>${r}</li>`).join('')}</ul></div>
    <div class="vm-section"><h4>${t('vac_ben')}</h4><ul>${v.benefits.map(b => `<li>${b}</li>`).join('')}</ul></div>
    <button class="vm-apply-btn" onclick="applyVacancy('${v.title}')">
      <i class="fab fa-whatsapp"></i> ${t('vac_apply_btn')}
    </button>`;

  document.getElementById('vacancy-modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

document.getElementById('vacancy-modal-close').addEventListener('click', closeVacancyModal);
document.getElementById('vacancy-modal-overlay').addEventListener('click', function(e) {
  if (e.target === this) closeVacancyModal();
});
function closeVacancyModal() {
  document.getElementById('vacancy-modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}
function applyVacancy(title) {
  const msg = t('vac_apply_msg').replace('{title}', title);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

// ============================================================
// CART
// ============================================================
function addToCart(item, cat) {
  const existing = cart.find(c => c.id === item.id);
  if (existing) { existing.qty += 1; }
  else { cart.push({ id: item.id, name: item.name, price: item.price, qty: 1, cat }); }
  updateCartUI();
  showToast(`${item.name} ${t('toast_added')}`, 'success');
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((s, c) => s + c.qty, 0);
  const badge = document.getElementById('cart-badge');
  badge.textContent = totalItems;
  badge.classList.toggle('show', totalItems > 0);

  const itemsEl = document.getElementById('cart-items');
  const footer = document.getElementById('cart-footer');

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="cart-empty">${t('cart_empty')}</p>`;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';
  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="images/sushi-plate.jpg" alt="${item.name}" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${(item.price * item.qty).toFixed(2)} AZN</div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="changeQty('${item.id}',-1)"><i class="fas fa-minus"></i></button>
        <span class="cart-qty">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.id}',1)"><i class="fas fa-plus"></i></button>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart('${item.id}')"><i class="fas fa-trash"></i></button>
    </div>
  `).join('');

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById('cart-total-price').textContent = total.toFixed(2);

  // update translated labels in footer
  document.querySelector('#cart-footer .cart-total span[data-i18n]').textContent = t('cart_total');
  document.querySelector('#order-btn span[data-i18n]').textContent = t('cart_order');
}

// Cart toggle
document.getElementById('cart-toggle-btn').addEventListener('click', () => {
  const sidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('cart-overlay');
  const isOpen = sidebar.classList.toggle('open');
  overlay.classList.toggle('open', isOpen);
  // do NOT set body overflow – cart has its own scroll
});
document.getElementById('cart-close').addEventListener('click', closeCart);
document.getElementById('cart-overlay').addEventListener('click', closeCart);

function closeCart() {
  document.getElementById('cart-sidebar').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('open');
}

// Order via WhatsApp
document.getElementById('order-btn').addEventListener('click', () => {
  if (cart.length === 0) return;
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  let msg = t('order_msg_header');
  cart.forEach(item => { msg += `• ${item.name} x${item.qty} – ${(item.price * item.qty).toFixed(2)} AZN\n`; });
  msg += '\n' + t('order_msg_total').replace('{total}', total.toFixed(2));
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
});

// ============================================================
// RESERVATION
// ============================================================
document.getElementById('reservation-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const name   = document.getElementById('res-name').value.trim();
  const phone  = document.getElementById('res-phone').value.trim();
  const guests = document.getElementById('res-guests').value;
  const date   = document.getElementById('res-date').value;
  const time   = document.getElementById('res-time').value;
  const note   = document.getElementById('res-note').value.trim();

  if (!name || !phone || !date) {
    showToast(t('toast_fill'), 'error');
    return;
  }

  let msg = t('res_msg_header');
  msg += `${t('res_msg_name')} ${name}\n`;
  msg += `${t('res_msg_phone')} ${phone}\n`;
  msg += `${t('res_msg_guests')} ${guests}\n`;
  msg += `${t('res_msg_date')} ${date}\n`;
  msg += `${t('res_msg_time')} ${time}\n`;
  if (note) msg += `${t('res_msg_note')} ${note}\n`;
  msg += t('res_msg_thanks');

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
});

// ============================================================
// FAQ ACCORDION
// ============================================================
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', function() {
    const item = this.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ============================================================
// TOAST
// ============================================================
let toastEl = null;
let toastTimeout;
function showToast(msg, type = '') {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = msg;
  toastEl.className = `toast ${type}`;
  void toastEl.offsetWidth; // reflow
  toastEl.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toastEl.classList.remove('show'), 2500);
}

// ============================================================
// SET MIN DATE FOR RESERVATION
// ============================================================
(function() {
  const dateInput = document.getElementById('res-date');
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }
})();

// ============================================================
// INIT
// ============================================================
initLangSwitcher();
applyTranslations();   // applies initial AZ translations
renderMenu('rolls');
renderVacancies();
updateCartUI();
