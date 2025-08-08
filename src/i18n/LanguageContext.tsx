import React, { createContext, useState, useContext, ReactNode } from 'react';

type TranslationKeys = {
  // Footer
  pages: string;
  store: string;
  collections: string;
  support: string;
  product: string;
  terms: string;
  privacyPolicy: string;
  copyright: string;
  followUs: string;
  
  // HeroPage
  heroTitle: string;
  heroSubtitle: string;
  
  // BrandsSection
  brandsTitle: string;
  brandsSubtitle: string;
  
  // WhyVibeStrings
  whyTitle: string;
  smoothBrowsing: string;
  smoothBrowsingDesc: string;
  easyDelivery: string;
  easyDeliveryDesc: string;
  swiftPayments: string;
  swiftPaymentsDesc: string;
  
  // BrowseBuySection
  browseBuyTitle: string;
  
  // ModelsPage
  backToHome: string;
  playLikeRockstar: string;
  playLikeRockstarDesc: string;
  checkOutSelection: string;
  filterByType: string;
  searchByName: string;
  showingResults: string;
  from: string;
  
  // GuitarDetailsPage
  backToList: string;
  specification: string;
  whoPlaysIt: string;
};

const translations: Record<string, TranslationKeys> = {
  en: {
    // Footer
    pages: 'PAGES',
    store: 'Store',
    collections: 'Collections',
    support: 'Support',
    product: 'PRODUCT',
    terms: 'Terms',
    privacyPolicy: 'Privacy Policy',
    copyright: 'Copyright',
    followUs: 'FOLLOW US',
    
    // HeroPage
    heroTitle: 'Browse top quality Guitars online',
    heroSubtitle: 'Excite. Own. Unleash your strings. Explore the best collection of guitars.',
    
    // BrandsSection
    brandsTitle: 'Featuring the Best Brands',
    brandsSubtitle: 'Select your preferred brand and explore our exquisite collection.',
    
    // WhyVibeStrings
    whyTitle: 'Why VibeStrings?',
    smoothBrowsing: 'Smooth Browsing',
    smoothBrowsingDesc: 'Effortlessly explore a wide range of guitars and brands.',
    easyDelivery: 'Easy Delivery',
    easyDeliveryDesc: 'Fast and reliable delivery to your doorstep.',
    swiftPayments: 'Swift Payments',
    swiftPaymentsDesc: 'Secure and quick payment options for your convenience.',
    
    // BrowseBuySection
    browseBuyTitle: 'Browse and buy your favorite guitars with VibeStrings.',
    
    // ModelsPage
    backToHome: 'Back to Home',
    playLikeRockstar: 'Play like a Rock star',
    playLikeRockstarDesc: 'Wide selection of guitars ready to rock the 1000s. Discover the best models from your favorite brand and unleash your inner musician. Find your perfect sound and style today.',
    checkOutSelection: 'Check out the Selection',
    filterByType: 'Filter by type',
    searchByName: 'Search by name',
    showingResults: 'SHOWING',
    from: 'RESULTS FROM',
    
    // GuitarDetailsPage
    backToList: 'Back to list',
    specification: 'Specification',
    whoPlaysIt: 'Who plays it?',
  },
  mk: {
    // Footer
    pages: 'СТРАНИЦИ',
    store: 'Продавница',
    collections: 'Колекции',
    support: 'Поддршка',
    product: 'ПРОИЗВОД',
    terms: 'Услови',
    privacyPolicy: 'Политика на приватност',
    copyright: 'Авторски права',
    followUs: 'СЛЕДЕТЕ НЕ',
    
    // HeroPage
    heroTitle: 'Прегледајте ги најдобрите гитари онлајн',
    heroSubtitle: 'Возбудете се. Поседувајте. Ослободете ги вашите жици. Истражете ја најдобрата колекција гитари.',
    
    // BrandsSection
    brandsTitle: 'Најдобрите брендови',
    brandsSubtitle: 'Изберете го вашиот омилен бренд и истражете ја нашата извонредна колекција.',
    
    // WhyVibeStrings
    whyTitle: 'Зошто VibeStrings?',
    smoothBrowsing: 'Лесно прелистување',
    smoothBrowsingDesc: 'Лесно истражете широк спектар на гитари и брендови.',
    easyDelivery: 'Лека испорака',
    easyDeliveryDesc: 'Брза и сигурна испорака до вашата врата.',
    swiftPayments: 'Брзи плаќања',
    swiftPaymentsDesc: 'Сигурни и брзи опции за плаќање за ваша удобност.',
    
    // BrowseBuySection
    browseBuyTitle: 'Прегледајте и купете ги вашите омилени гитари со VibeStrings.',
    
    // ModelsPage
    backToHome: 'Назад кон почетна',
    playLikeRockstar: 'Свирете како рок ѕвезда',
    playLikeRockstarDesc: 'Широк избор на гитари спремни за рок. Откријте ги најдобрите модели од вашиот омилен бренд и ослободете го вашиот внатрешен музичар. Пронајдете го вашиот совршен звук и стил денес.',
    checkOutSelection: 'Погледнете ја селекцијата',
    filterByType: 'Филтрирај по тип',
    searchByName: 'Пребарај по име',
    showingResults: 'ПРИКАЖУВАМЕ',
    from: 'РЕЗУЛТАТИ ОД',
    
    // GuitarDetailsPage
    backToList: 'Назад кон листата',
    specification: 'Спецификација',
    whoPlaysIt: 'Кој ја свири?',
  },
  al: {
    // Footer
    pages: 'FAQET',
    store: 'Dyqan',
    collections: 'Koleksione',
    support: 'Mbështetje',
    product: 'PRODUKTI',
    terms: 'Kushtet',
    privacyPolicy: 'Politika e privatësisë',
    copyright: 'E drejta e autorit',
    followUs: 'NA NDIQNI',
    
    // HeroPage
    heroTitle: 'Shfletoni kitarat më të mira online',
    heroSubtitle: 'Eksitohuni. Pronësohuni. Lironi telat tuaj. Eksploroni koleksionin më të mirë të kitarave.',
    
    // BrandsSection
    brandsTitle: 'Markat më të mira',
    brandsSubtitle: 'Zgjidhni markën tuaj të preferuar dhe eksploroni koleksionin tonë të shkëlqyeshëm.',
    
    // WhyVibeStrings
    whyTitle: 'Pse VibeStrings?',
    smoothBrowsing: 'Shfletim i lehtë',
    smoothBrowsingDesc: 'Eksploroni lehtësisht një gamë të gjerë kitarash dhe markash.',
    easyDelivery: 'Dorëzim i lehtë',
    easyDeliveryDesc: 'Dorëzim i shpejtë dhe i besueshëm deri te dera juaj.',
    swiftPayments: 'Pagesa të shpejta',
    swiftPaymentsDesc: 'Opsione të sigurta dhe të shpejta për pagesa për lehtësinë tuaj.',
    
    // BrowseBuySection
    browseBuyTitle: 'Shfletoni dhe blini kitarat tuaja të preferuara me VibeStrings.',
    
    // ModelsPage
    backToHome: 'Kthehu në shtëpi',
    playLikeRockstar: 'Luaj si një yll rok',
    playLikeRockstarDesc: 'Zgjedhje e gjerë kitarash gati për të luajtur rok. Zbuloni modelet më të mira nga marka juaj e preferuar dhe lironi muzikantin tuaj të brendshëm. Gjeni zërin dhe stilin tuaj të përsosur sot.',
    checkOutSelection: 'Shikoni përzgjedhjen',
    filterByType: 'Filtro sipas tipit',
    searchByName: 'Kërko sipas emrit',
    showingResults: 'DUKE TREGUAR',
    from: 'REZULTATE NGA',
    
    // GuitarDetailsPage
    backToList: 'Kthehu në listë',
    specification: 'Specifikimi',
    whoPlaysIt: 'Kush e luan?',
  },
};

type Language = 'en' | 'mk' | 'al';

export const LanguageContext = createContext<{
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}>({
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => key,
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');
  const t = (key: string) => translations[language][key as keyof TranslationKeys] || key;
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
