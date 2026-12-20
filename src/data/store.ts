export type ProductCategory = 'all' | 'dresses' | 'cardigans' | 'sets';
export type DeliveryMethod = 'home' | 'desk';

export interface ProductColor {
  name: string;
  hex: string;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  image: string;
  gallery?: string[];
  tag: string;
  description: string;
  fabric: string;
  fit: string;
  care: string;
  colors: ProductColor[];
  sizes: string[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  image: string;
  price: number;
  color: string;
  size: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  wilaya: string;
  commune: string;
  deliveryMethod: DeliveryMethod;
  notes: string;
  items: {
    name: string;
    color: string;
    size: string;
    quantity: number;
    price: number;
  }[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export interface Wilaya {
  code: string;
  name: string;
  homeFee: number;
  deskFee: number;
}

export const STORE_INFO = {
  brand: 'M&H Boutique',
  phone: '0550 48 12 90',
  phoneHref: 'tel:+213550481290',
  whatsappHref:
    'https://wa.me/213550481290?text=' +
    encodeURIComponent('مرحباً، أرغب في الاستفسار عن تشكيلة M&H Boutique'),
  instagram: '@boutique.mh.dz',
  instagramHref: 'https://instagram.com/boutique.mh.dz',
  city: 'الجزائر العاصمة - المحمدية',
  freeDeliveryThreshold: 12000,
};

export const HERO_IMAGE = '/assets/aistudio/IMG-20261219-WA0009_ae6ca1d6.jpg';
export const ATELIER_IMAGE = '/assets/aistudio/IMG-20261219-WA0007_d4277748.jpg';

const DRESS_BLACK_IMG = '/assets/aistudio/IMG-20261219-WA0009_ae6ca1d6.jpg';
const DRESS_BURGUNDY_IMG = '/src/assets/images/dress_beaded_burgundy_1797761060370.jpg';
const DRESS_BEIGE_IMG = '/src/assets/images/dress_beaded_beige_1797761060534.jpg';
const DRESS_ALL_COLORS_IMG = '/assets/aistudio/IMG-20261219-WA0007_d4277748.jpg';

const DRESS_COLORS: ProductColor[] = [
  { name: 'Noir', hex: '#1C1C1E', image: DRESS_BLACK_IMG },
  { name: 'Bordeaux', hex: '#6E1E32', image: DRESS_BURGUNDY_IMG },
  { name: 'Beige', hex: '#DFCAA8', image: DRESS_BEIGE_IMG },
  { name: 'Camel', hex: '#B48858', image: DRESS_ALL_COLORS_IMG },
  { name: 'Marron', hex: '#543C32', image: DRESS_ALL_COLORS_IMG },
];

const DRESS_GALLERY = [DRESS_BLACK_IMG, DRESS_BURGUNDY_IMG, DRESS_BEIGE_IMG, DRESS_ALL_COLORS_IMG];

export const CATEGORY_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'dresses', label: 'فساتين مطرّزة' },
  { id: 'cardigans', label: 'سترات شتوية' },
  { id: 'sets', label: 'أطقم بليسيه' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'beaded-collar-dress-black',
    name: 'Robe longue brodée — Noir',
    category: 'dresses',
    categoryLabel: 'فساتين مطرّزة',
    price: 8000,
    originalPrice: 10000,
    image: DRESS_BLACK_IMG,
    gallery: DRESS_GALLERY,
    tag: 'الأكثر طلباً',
    description:
      'فستان محتشم طويل بأزرار أمامية وحزام خصر رفيع مزيّن بحبات اللؤلؤ، يتميز بياقة وأكمام مطرّزة يدوياً بالأحجار الدقيقة لمظهر راقٍ في المناسبات والخرجات.',
    fabric: 'كريب فاخر ثقيل بانسيابية عالية',
    fit: 'قصة مستقيمة محتشمة مع حزام قابل للتعديل',
    care: 'غسيل لطيف معكوس بماء بارد وكيّ بالبخار',
    colors: DRESS_COLORS,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'beaded-collar-dress-burgundy',
    name: 'Robe longue brodée — Bordeaux',
    category: 'dresses',
    categoryLabel: 'فساتين مطرّزة',
    price: 8000,
    originalPrice: 10000,
    image: DRESS_BURGUNDY_IMG,
    gallery: [DRESS_BURGUNDY_IMG, DRESS_BLACK_IMG, DRESS_BEIGE_IMG, DRESS_ALL_COLORS_IMG],
    tag: 'لون الموسم',
    description:
      'نفس الفستان الأيقوني بلون أحمر قاتم فاخر وتطريزات متناغمة من الأحجار الدقيقة على الياقة والأكمام مع حزام لؤلؤي رفيع يبرز أناقة القصّة.',
    fabric: 'كريب فاخر ثقيل بانسيابية عالية',
    fit: 'قصة مستقيمة محتشمة مع حزام قابل للتعديل',
    care: 'غسيل لطيف معكوس بماء بارد وكيّ بالبخار',
    colors: [DRESS_COLORS[1], DRESS_COLORS[0], DRESS_COLORS[2], DRESS_COLORS[3], DRESS_COLORS[4]],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'beaded-collar-dress-beige',
    name: 'Robe longue brodée — Beige',
    category: 'dresses',
    categoryLabel: 'فساتين مطرّزة',
    price: 8000,
    originalPrice: 10000,
    image: DRESS_BEIGE_IMG,
    gallery: [DRESS_BEIGE_IMG, DRESS_BLACK_IMG, DRESS_BURGUNDY_IMG, DRESS_ALL_COLORS_IMG],
    tag: 'وصل حديثاً',
    description:
      'إصدار هادئ ومشرق باللون البيج الكريمي مع تطريزات دقيقة بدرجة ذهبية ناعمة على الياقة والأكمام لإطلالة نهارية ومسائية راقية.',
    fabric: 'كريب فاخر ثقيل بانسيابية عالية',
    fit: 'قصة مستقيمة محتشمة مع حزام قابل للتعديل',
    care: 'غسيل لطيف معكوس بماء بارد وكيّ بالبخار',
    colors: [DRESS_COLORS[2], DRESS_COLORS[0], DRESS_COLORS[1], DRESS_COLORS[3], DRESS_COLORS[4]],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'pearl-cardigan-black',
    name: 'Cardigan fleuri perlé — Noir',
    category: 'cardigans',
    categoryLabel: 'سترات شتوية',
    price: 4000,
    originalPrice: 6000,
    image: '/assets/aistudio/IMG-20261219-WA0014_bfad4607.jpg',
    gallery: [
      '/assets/aistudio/IMG-20261219-WA0014_bfad4607.jpg',
      '/assets/aistudio/IMG-20261219-WA0013_4e281865.jpg',
      '/assets/aistudio/IMG-20261219-WA0012_8a481ec9.jpg',
    ],
    tag: 'وصل حديثاً',
    description:
      'سترة ناعمة دافئة مزيّنة بأزهار الكريستال واللؤلؤ مع جيبين أماميين وأطراف أكمام عاجية بزر متباين تمنحك إطلالة أنثوية دافئة.',
    fabric: 'تريكو ناعم فاخر عالي الدفء',
    fit: 'قصة قصيرة مريحة فوق التنانير والفساتين',
    care: 'غسيل يدوي بماء بارد وتجفيف مسطّح',
    colors: [
      { name: 'Noir & Ivoire', hex: '#1B1B1D', image: '/assets/aistudio/IMG-20261219-WA0014_bfad4607.jpg' },
      { name: 'Marron & Ivoire', hex: '#4B2F23', image: '/assets/aistudio/IMG-20261219-WA0013_4e281865.jpg' },
      { name: 'Ivoire & Rose', hex: '#F1EEE8', image: '/assets/aistudio/IMG-20261219-WA0012_8a481ec9.jpg' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'pearl-cardigan-brown',
    name: 'Cardigan fleuri perlé — Marron',
    category: 'cardigans',
    categoryLabel: 'سترات شتوية',
    price: 4000,
    originalPrice: 6000,
    image: '/assets/aistudio/IMG-20261219-WA0013_4e281865.jpg',
    gallery: [
      '/assets/aistudio/IMG-20261219-WA0013_4e281865.jpg',
      '/assets/aistudio/IMG-20261219-WA0014_bfad4607.jpg',
      '/assets/aistudio/IMG-20261219-WA0012_8a481ec9.jpg',
    ],
    tag: 'متوفر الآن',
    description:
      'نفس الموديل الأيقوني بدرجة البني الشوكولا الدافئة مع تطريزات اللؤلؤ البيضاء وأساور الأكمام العاجية الناعمة لتنسيق يومي راقٍ.',
    fabric: 'تريكو ناعم فاخر عالي الدفء',
    fit: 'قصة قصيرة مريحة فوق التنانير والفساتين',
    care: 'غسيل يدوي بماء بارد وتجفيف مسطّح',
    colors: [
      { name: 'Marron & Ivoire', hex: '#4B2F23', image: '/assets/aistudio/IMG-20261219-WA0013_4e281865.jpg' },
      { name: 'Noir & Ivoire', hex: '#1B1B1D', image: '/assets/aistudio/IMG-20261219-WA0014_bfad4607.jpg' },
      { name: 'Ivoire & Rose', hex: '#F1EEE8', image: '/assets/aistudio/IMG-20261219-WA0012_8a481ec9.jpg' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'pearl-cardigan-ivory',
    name: 'Cardigan fleuri perlé — Ivoire & Rose',
    category: 'cardigans',
    categoryLabel: 'سترات شتوية',
    price: 4000,
    originalPrice: 6000,
    image: '/assets/aistudio/IMG-20261219-WA0012_8a481ec9.jpg',
    gallery: [
      '/assets/aistudio/IMG-20261219-WA0012_8a481ec9.jpg',
      '/assets/aistudio/IMG-20261219-WA0014_bfad4607.jpg',
      '/assets/aistudio/IMG-20261219-WA0013_4e281865.jpg',
    ],
    tag: 'إصدار محدود',
    description:
      'إطلالة مشرقة باللون الأبيض العاجي مع لمسة أكمام وردية ناعمة وأزهار مرصعة باللؤلؤ تضفي نعومة مميزة في الأيام الباردة.',
    fabric: 'تريكو ناعم فاخر عالي الدفء',
    fit: 'قصة قصيرة مريحة فوق التنانير والفساتين',
    care: 'غسيل يدوي بماء بارد وتجفيف مسطّح',
    colors: [
      { name: 'Ivoire & Rose', hex: '#F1EEE8', image: '/assets/aistudio/IMG-20261219-WA0012_8a481ec9.jpg' },
      { name: 'Noir & Ivoire', hex: '#1B1B1D', image: '/assets/aistudio/IMG-20261219-WA0014_bfad4607.jpg' },
      { name: 'Marron & Ivoire', hex: '#4B2F23', image: '/assets/aistudio/IMG-20261219-WA0013_4e281865.jpg' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'pleated-pearl-set-brown',
    name: 'Ensemble plissé perlé — Marron',
    category: 'sets',
    categoryLabel: 'أطقم بليسيه',
    price: 8000,
    originalPrice: 9000,
    image: '/assets/aistudio/IMG-20261219-WA0010_faae7baf.jpg',
    gallery: [
      '/assets/aistudio/IMG-20261219-WA0010_faae7baf.jpg',
      '/assets/aistudio/IMG-20261219-WA0008_86619b0f.jpg',
    ],
    tag: 'الأكثر طلباً',
    description:
      'طقم قطعتين يجمع بين سترة مخصّرة بأزرار لؤلؤ وياقة وجيوب مرصعة باللؤلؤ مع تنورة بليسيه ميدي بانسيابية راقية تناسب المناسبات والعمل.',
    fabric: 'كريب مخملي ناعم متماسك',
    fit: 'طقم متناسق بقصة كلاسيكية أنيقة',
    care: 'غسيل لطيف مع الحفاظ على ثنيات البليسيه',
    colors: [
      { name: 'Marron', hex: '#4A2E27', image: '/assets/aistudio/IMG-20261219-WA0010_faae7baf.jpg' },
      { name: 'Blanc', hex: '#F3F2EE', image: '/assets/aistudio/IMG-20261219-WA0008_86619b0f.jpg' },
      { name: 'Noir', hex: '#1B1B1D', image: '/assets/aistudio/IMG-20261219-WA0008_86619b0f.jpg' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'pleated-pearl-set-duo',
    name: 'Ensemble plissé perlé — Blanc & Noir',
    category: 'sets',
    categoryLabel: 'أطقم بليسيه',
    price: 8000,
    originalPrice: 9000,
    image: '/assets/aistudio/IMG-20261219-WA0008_86619b0f.jpg',
    gallery: [
      '/assets/aistudio/IMG-20261219-WA0008_86619b0f.jpg',
      '/assets/aistudio/IMG-20261219-WA0010_faae7baf.jpg',
    ],
    tag: 'وصل حديثاً',
    description:
      'الطقم الأنيق بخياري الأبيض اللؤلؤي والأسود الكلاسيكي، بتفاصيل تطريز اللؤلؤ على الياقة والجيوب وأزرار لؤلؤية تكتمل بها إطلالة متناسقة جاهزة.',
    fabric: 'كريب مخملي ناعم متماسك',
    fit: 'طقم متناسق بقصة كلاسيكية أنيقة',
    care: 'غسيل لطيف مع الحفاظ على ثنيات البليسيه',
    colors: [
      { name: 'Blanc', hex: '#F3F2EE', image: '/assets/aistudio/IMG-20261219-WA0008_86619b0f.jpg' },
      { name: 'Noir', hex: '#1B1B1D', image: '/assets/aistudio/IMG-20261219-WA0008_86619b0f.jpg' },
      { name: 'Marron', hex: '#4A2E27', image: '/assets/aistudio/IMG-20261219-WA0010_faae7baf.jpg' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
];

export const WILAYAS: Wilaya[] = [
  { code: '01', name: 'أدرار', homeFee: 600, deskFee: 400 },
  { code: '02', name: 'الشلف', homeFee: 600, deskFee: 400 },
  { code: '03', name: 'الأغواط', homeFee: 600, deskFee: 400 },
  { code: '04', name: 'أم البواقي', homeFee: 600, deskFee: 400 },
  { code: '05', name: 'باتنة', homeFee: 600, deskFee: 400 },
  { code: '06', name: 'بجاية', homeFee: 600, deskFee: 400 },
  { code: '07', name: 'بسكرة', homeFee: 600, deskFee: 400 },
  { code: '08', name: 'بشار', homeFee: 600, deskFee: 400 },
  { code: '09', name: 'البليدة', homeFee: 600, deskFee: 400 },
  { code: '10', name: 'البويرة', homeFee: 600, deskFee: 400 },
  { code: '11', name: 'تمنراست', homeFee: 600, deskFee: 400 },
  { code: '12', name: 'تبسة', homeFee: 600, deskFee: 400 },
  { code: '13', name: 'تلمسان', homeFee: 600, deskFee: 400 },
  { code: '14', name: 'تيارت', homeFee: 600, deskFee: 400 },
  { code: '15', name: 'تيزي وزو', homeFee: 600, deskFee: 400 },
  { code: '16', name: 'الجزائر', homeFee: 600, deskFee: 400 },
  { code: '17', name: 'الجلفة', homeFee: 600, deskFee: 400 },
  { code: '18', name: 'جيجل', homeFee: 600, deskFee: 400 },
  { code: '19', name: 'سطيف', homeFee: 600, deskFee: 400 },
  { code: '20', name: 'سعيدة', homeFee: 600, deskFee: 400 },
  { code: '21', name: 'سكيكدة', homeFee: 600, deskFee: 400 },
  { code: '22', name: 'سيدي بلعباس', homeFee: 600, deskFee: 400 },
  { code: '23', name: 'عنابة', homeFee: 600, deskFee: 400 },
  { code: '24', name: 'قالمة', homeFee: 600, deskFee: 400 },
  { code: '25', name: 'قسنطينة', homeFee: 600, deskFee: 400 },
  { code: '26', name: 'المدية', homeFee: 600, deskFee: 400 },
  { code: '27', name: 'مستغانم', homeFee: 600, deskFee: 400 },
  { code: '28', name: 'المسيلة', homeFee: 600, deskFee: 400 },
  { code: '29', name: 'معسكر', homeFee: 600, deskFee: 400 },
  { code: '30', name: 'ورقلة', homeFee: 600, deskFee: 400 },
  { code: '31', name: 'وهران', homeFee: 600, deskFee: 400 },
  { code: '32', name: 'البيض', homeFee: 600, deskFee: 400 },
  { code: '33', name: 'إليزي', homeFee: 600, deskFee: 400 },
  { code: '34', name: 'برج بوعريريج', homeFee: 600, deskFee: 400 },
  { code: '35', name: 'بومرداس', homeFee: 600, deskFee: 400 },
  { code: '36', name: 'الطارف', homeFee: 600, deskFee: 400 },
  { code: '37', name: 'تندوف', homeFee: 600, deskFee: 400 },
  { code: '38', name: 'تيسمسيلت', homeFee: 600, deskFee: 400 },
  { code: '39', name: 'الوادي', homeFee: 600, deskFee: 400 },
  { code: '40', name: 'خنشلة', homeFee: 600, deskFee: 400 },
  { code: '41', name: 'سوق أهراس', homeFee: 600, deskFee: 400 },
  { code: '42', name: 'تيبازة', homeFee: 600, deskFee: 400 },
  { code: '43', name: 'ميلة', homeFee: 600, deskFee: 400 },
  { code: '44', name: 'عين الدفلى', homeFee: 600, deskFee: 400 },
  { code: '45', name: 'النعامة', homeFee: 600, deskFee: 400 },
  { code: '46', name: 'عين تموشنت', homeFee: 600, deskFee: 400 },
  { code: '47', name: 'غرداية', homeFee: 600, deskFee: 400 },
  { code: '48', name: 'غليزان', homeFee: 600, deskFee: 400 },
  { code: '49', name: 'تيميمون', homeFee: 600, deskFee: 400 },
  { code: '50', name: 'برج باجي مختار', homeFee: 600, deskFee: 400 },
  { code: '51', name: 'أولاد جلال', homeFee: 600, deskFee: 400 },
  { code: '52', name: 'بني عباس', homeFee: 600, deskFee: 400 },
  { code: '53', name: 'عين صالح', homeFee: 600, deskFee: 400 },
  { code: '54', name: 'عين قزام', homeFee: 600, deskFee: 400 },
  { code: '55', name: 'تقرت', homeFee: 600, deskFee: 400 },
  { code: '56', name: 'جانت', homeFee: 600, deskFee: 400 },
  { code: '57', name: 'المغير', homeFee: 600, deskFee: 400 },
  { code: '58', name: 'المنيعة', homeFee: 600, deskFee: 400 },
  { code: '59', name: 'آفلو', homeFee: 600, deskFee: 400 },
  { code: '60', name: 'بريكة', homeFee: 600, deskFee: 400 },
  { code: '61', name: 'القنطرة', homeFee: 600, deskFee: 400 },
  { code: '62', name: 'بئر العاتر', homeFee: 600, deskFee: 400 },
  { code: '63', name: 'العريشة', homeFee: 600, deskFee: 400 },
  { code: '64', name: 'قصر الشلالة', homeFee: 600, deskFee: 400 },
  { code: '65', name: 'عين وسارة', homeFee: 600, deskFee: 400 },
  { code: '66', name: 'مسعد', homeFee: 600, deskFee: 400 },
  { code: '67', name: 'قصر البخاري', homeFee: 600, deskFee: 400 },
  { code: '68', name: 'بوسعادة', homeFee: 600, deskFee: 400 },
  { code: '69', name: 'الأبيض سيدي الشيخ', homeFee: 600, deskFee: 400 },
];

export function formatDZD(amount: number): string {
  return `${new Intl.NumberFormat('en-US').format(amount)} د.ج`;
}
