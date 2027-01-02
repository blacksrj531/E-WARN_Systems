import { createContext, useContext, useState, useEffect } from 'react';

const LocaleContext = createContext();

export const useLocale = () => useContext(LocaleContext);

export const CURRENCIES = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', rate: 1, locale: 'en-IN', decimals: 0 },
  { code: 'USD', symbol: '$', name: 'US Dollar', rate: 0.0119, locale: 'en-US', decimals: 2 },
  { code: 'EUR', symbol: '€', name: 'Euro', rate: 0.0110, locale: 'de-DE', decimals: 2 },
  { code: 'GBP', symbol: '£', name: 'British Pound', rate: 0.0094, locale: 'en-GB', decimals: 2 },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', rate: 0.0437, locale: 'en-AE', decimals: 2 },
  { code: 'SAR', symbol: '﷼', name: 'Saudi Riyal', rate: 0.0446, locale: 'en-SA', decimals: 2 },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', rate: 1.82, locale: 'ja-JP', decimals: 0 },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', rate: 0.086, locale: 'zh-CN', decimals: 2 },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', rate: 0.0183, locale: 'en-AU', decimals: 2 },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', rate: 0.0165, locale: 'en-CA', decimals: 2 },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', rate: 0.0159, locale: 'en-SG', decimals: 2 },
  { code: 'CHF', symbol: 'CHF', name: 'Swiss Franc', rate: 0.0105, locale: 'de-CH', decimals: 2 },
  { code: 'KRW', symbol: '₩', name: 'South Korean Won', rate: 16.5, locale: 'ko-KR', decimals: 0 },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real', rate: 0.068, locale: 'pt-BR', decimals: 2 },
  { code: 'RUB', symbol: '₽', name: 'Russian Ruble', rate: 1.15, locale: 'ru-RU', decimals: 2 },
  { code: 'ZAR', symbol: 'R', name: 'South African Rand', rate: 0.215, locale: 'en-ZA', decimals: 2 },
  { code: 'MYR', symbol: 'RM', name: 'Malaysian Ringgit', rate: 0.052, locale: 'ms-MY', decimals: 2 },
  { code: 'THB', symbol: '฿', name: 'Thai Baht', rate: 0.41, locale: 'th-TH', decimals: 2 },
  { code: 'IDR', symbol: 'Rp', name: 'Indonesian Rupiah', rate: 188.0, locale: 'id-ID', decimals: 0 },
  { code: 'BDT', symbol: '৳', name: 'Bangladeshi Taka', rate: 1.42, locale: 'bn-BD', decimals: 2 },
  { code: 'NPR', symbol: '₨', name: 'Nepalese Rupee', rate: 1.60, locale: 'ne-NP', decimals: 2 },
  { code: 'LKR', symbol: 'Rs', name: 'Sri Lankan Rupee', rate: 3.55, locale: 'en-LK', decimals: 2 },
  { code: 'PKR', symbol: '₨', name: 'Pakistani Rupee', rate: 3.31, locale: 'en-PK', decimals: 2 },
];

export const LANGUAGES = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'mr', name: 'Marathi', native: 'मराठी' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ' },
  { code: 'es', name: 'Spanish', native: 'Español' },
  { code: 'fr', name: 'French', native: 'Français' },
  { code: 'de', name: 'German', native: 'Deutsch' },
  { code: 'zh', name: 'Chinese', native: '中文' },
  { code: 'ja', name: 'Japanese', native: '日本語' },
  { code: 'ko', name: 'Korean', native: '한국어' },
  { code: 'ar', name: 'Arabic', native: 'العربية' },
  { code: 'pt', name: 'Portuguese', native: 'Português' },
  { code: 'ru', name: 'Russian', native: 'Русский' },
];

const TRANSLATIONS = {
  en: {
    sort: 'Sort',
    filters: 'Filters',
    alsoAvailableOn: 'Also Available On',
    available: 'Available',
    inventory: 'EWARN Inventory',
    showingProducts: 'Showing {count} products',
    searchPlaceholder: 'Search components...',
    sortOrder: 'Sort Order',
    featured: 'Featured',
    lowToHigh: 'Price: Low to High',
    highToLow: 'Price: High to Low',
    maxPrice: 'Max Price',
    upTo: 'Up to',
    reset: 'Reset',
    categories: 'Categories',
    outOfStock: 'Out of Stock',
    noProducts: 'No products found matching your search criteria.',
    products: 'Products',
    aboutUs: 'About Us',
    testimonials: 'Testimonials',
    services: 'Services',
    login: 'Login',
    signUp: 'Sign up',
  },
  hi: {
    sort: 'क्रमबद्ध करें',
    filters: 'फ़िल्टर',
    alsoAvailableOn: 'यहाँ भी उपलब्ध',
    available: 'उपलब्ध',
    inventory: 'EWARN इन्वेंटरी',
    showingProducts: '{count} उत्पाद दिखाए जा रहे हैं',
    searchPlaceholder: 'कंपोनेंट खोजें...',
    sortOrder: 'क्रम',
    featured: 'विशेष',
    lowToHigh: 'कीमत: कम से अधिक',
    highToLow: 'कीमत: अधिक से कम',
    maxPrice: 'अधिकतम कीमत',
    upTo: 'अधिकतम',
    reset: 'रीसेट',
    categories: 'श्रेणियाँ',
    outOfStock: 'स्टॉक समाप्त',
    noProducts: 'आपकी खोज से मेल खाने वाला कोई उत्पाद नहीं मिला।',
    products: 'उत्पाद',
    aboutUs: 'हमारे बारे में',
    testimonials: 'प्रशंसापत्र',
    services: 'सेवाएं',
    login: 'लॉगिन',
    signUp: 'साइन अप',
  },
  bn: {
    sort: 'সাজান',
    filters: 'ফিল্টার',
    alsoAvailableOn: 'এখানেও উপলব্ধ',
    available: 'উপলব্ধ',
    inventory: 'EWARN ইনভেন্টরি',
    showingProducts: '{count}টি পণ্য দেখানো হচ্ছে',
    searchPlaceholder: 'কম্পোনেন্ট খুঁজুন...',
    sortOrder: 'সাজানোর ক্রম',
    featured: 'বিশেষ',
    lowToHigh: 'দাম: কম থেকে বেশি',
    highToLow: 'দাম: বেশি থেকে কম',
    maxPrice: 'সর্বোচ্চ দাম',
    upTo: 'সর্বোচ্চ',
    reset: 'রিসেট',
    categories: 'বিভাগসমূহ',
    outOfStock: 'স্টক শেষ',
    noProducts: 'আপনার অনুসন্ধানের সাথে মিলে এমন কোনো পণ্য পাওয়া যায়নি।',
    products: 'পণ্য',
    aboutUs: 'আমাদের সম্পর্কে',
    testimonials: 'মতামত',
    services: 'সেবা',
    login: 'লগইন',
    signUp: 'সাইন আপ',
  },
  es: {
    sort: 'Ordenar',
    filters: 'Filtros',
    alsoAvailableOn: 'También disponible en',
    available: 'Disponible',
    inventory: 'Inventario EWARN',
    showingProducts: 'Mostrando {count} productos',
    searchPlaceholder: 'Buscar componentes...',
    sortOrder: 'Orden',
    featured: 'Destacados',
    lowToHigh: 'Precio: menor a mayor',
    highToLow: 'Precio: mayor a menor',
    maxPrice: 'Precio máximo',
    upTo: 'Hasta',
    reset: 'Restablecer',
    categories: 'Categorías',
    outOfStock: 'Agotado',
    noProducts: 'No se encontraron productos.',
    products: 'Productos',
    aboutUs: 'Sobre nosotros',
    testimonials: 'Testimonios',
    services: 'Servicios',
    login: 'Iniciar sesión',
    signUp: 'Registrarse',
  },
  fr: {
    sort: 'Trier',
    filters: 'Filtres',
    alsoAvailableOn: 'Aussi disponible sur',
    available: 'Disponible',
    inventory: 'Inventaire EWARN',
    showingProducts: '{count} produits affichés',
    searchPlaceholder: 'Rechercher des composants...',
    sortOrder: 'Ordre de tri',
    featured: 'En vedette',
    lowToHigh: 'Prix : croissant',
    highToLow: 'Prix : décroissant',
    maxPrice: 'Prix max',
    upTo: "Jusqu'à",
    reset: 'Réinitialiser',
    categories: 'Catégories',
    outOfStock: 'Rupture de stock',
    noProducts: 'Aucun produit trouvé.',
    products: 'Produits',
    aboutUs: 'À propos',
    testimonials: 'Témoignages',
    services: 'Services',
    login: 'Connexion',
    signUp: "S'inscrire",
  },
  de: {
    sort: 'Sortieren',
    filters: 'Filter',
    alsoAvailableOn: 'Auch erhältlich auf',
    available: 'Verfügbar',
    inventory: 'EWARN Inventar',
    showingProducts: '{count} Produkte angezeigt',
    searchPlaceholder: 'Komponenten suchen...',
    sortOrder: 'Sortierung',
    featured: 'Empfohlen',
    lowToHigh: 'Preis: aufsteigend',
    highToLow: 'Preis: absteigend',
    maxPrice: 'Höchstpreis',
    upTo: 'Bis zu',
    reset: 'Zurücksetzen',
    categories: 'Kategorien',
    outOfStock: 'Ausverkauft',
    noProducts: 'Keine Produkte gefunden.',
    products: 'Produkte',
    aboutUs: 'Über uns',
    testimonials: 'Referenzen',
    services: 'Dienste',
    login: 'Anmelden',
    signUp: 'Registrieren',
  },
  ja: {
    sort: '並び替え',
    filters: 'フィルター',
    alsoAvailableOn: '他のストア',
    available: '販売中',
    inventory: 'EWARN 在庫',
    showingProducts: '{count} 件の商品を表示中',
    searchPlaceholder: '部品を検索...',
    sortOrder: '並び順',
    featured: 'おすすめ',
    lowToHigh: '価格が安い順',
    highToLow: '価格が高い順',
    maxPrice: '上限価格',
    upTo: '最大',
    reset: 'リセット',
    categories: 'カテゴリー',
    outOfStock: '在庫切れ',
    noProducts: '一致する商品が見つかりませんでした。',
    products: '製品',
    aboutUs: '会社概要',
    testimonials: 'お客様の声',
    services: 'サービス',
    login: 'ログイン',
    signUp: '新規登録',
  },
  zh: {
    sort: '排序',
    filters: '筛选',
    alsoAvailableOn: '其他购买渠道',
    available: '购买渠道',
    inventory: 'EWARN 库存',
    showingProducts: '显示 {count} 件商品',
    searchPlaceholder: '搜索元器件...',
    sortOrder: '排序方式',
    featured: '精选',
    lowToHigh: '价格从低到高',
    highToLow: '价格从高到低',
    maxPrice: '最高价格',
    upTo: '最高',
    reset: '重置',
    categories: '分类',
    outOfStock: '缺货',
    noProducts: '未找到符合条件的商品。',
    products: '产品',
    aboutUs: '关于我们',
    testimonials: '客户评价',
    services: '服务',
    login: '登录',
    signUp: '注册',
  },
};

export const LocaleProvider = ({ children }) => {
  const [currencyCode, setCurrencyCode] = useState(() => localStorage.getItem('ewarn_currency') || 'INR');
  const [languageCode, setLanguageCode] = useState(() => localStorage.getItem('ewarn_language') || 'en');

  useEffect(() => {
    localStorage.setItem('ewarn_currency', currencyCode);
  }, [currencyCode]);

  useEffect(() => {
    localStorage.setItem('ewarn_language', languageCode);
    document.documentElement.lang = languageCode;

    const gtCode = languageCode === 'zh' ? 'zh-CN' : languageCode;
    const cookieVal = gtCode === 'en' ? '/en/en' : `/en/${gtCode}`;
    document.cookie = `googtrans=${cookieVal}; path=/`;
    document.cookie = `googtrans=${cookieVal}; path=/; domain=${window.location.hostname}`;

    const triggerTranslate = () => {
      const selectEl = document.querySelector('.goog-te-combo');
      if (selectEl) {
        selectEl.value = gtCode;
        selectEl.dispatchEvent(new Event('change'));
        return true;
      }
      return false;
    };

    if (!triggerTranslate()) {
      const timer = setInterval(() => {
        if (triggerTranslate()) clearInterval(timer);
      }, 300);
      setTimeout(() => clearInterval(timer), 6000);
    }
  }, [languageCode]);

  const currency = CURRENCIES.find(c => c.code === currencyCode) || CURRENCIES[0];

  const formatPrice = (inrInput) => {
    const inrNum = typeof inrInput === 'number'
      ? inrInput
      : parseInt(String(inrInput || '').replace(/[^\d]/g, '') || '0', 10);
    const converted = inrNum * currency.rate;
    try {
      return new Intl.NumberFormat(currency.locale, {
        style: 'currency',
        currency: currency.code,
        minimumFractionDigits: currency.decimals,
        maximumFractionDigits: currency.decimals,
      }).format(converted);
    } catch {
      return `${currency.symbol}${converted.toFixed(currency.decimals)}`;
    }
  };

  const t = (key, vars = {}) => {
    const dict = TRANSLATIONS[languageCode] || TRANSLATIONS.en;
    let str = dict[key] || TRANSLATIONS.en[key] || key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(`{${k}}`, v);
    }
    return str;
  };

  return (
    <LocaleContext.Provider value={{
      currency,
      currencyCode,
      setCurrencyCode,
      languageCode,
      setLanguageCode,
      formatPrice,
      t,
    }}>
      {children}
    </LocaleContext.Provider>
  );
};
