export interface Product {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  price: number;
  image: string;
  badge?: string;
  badgeAr?: string;
  category: string;
}

export const products: Product[] = [
  {
    id: 'bag-1',
    name: 'Serene Leather Handbag',
    nameAr: 'حقيبة يد جلدية هادئة',
    description: 'Buttery-soft full-grain leather with a hand-stitched finish and brass hardware.',
    descriptionAr: 'جلد طبيعي ناعم بخياطة يدوية وإكسسوارات نحاسية أنيقة.',
    price: 129,
    image: 'https://images.pexels.com/photos/27174573/pexels-photo-27174573.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'Bestseller',
    badgeAr: 'الأكثر مبيعاً',
    category: 'bags',
  },
  {
    id: 'bag-2',
    name: 'Everyday Tote Duo',
    nameAr: 'حقيبة توت اليومية',
    description: 'A matching pair in tan and cream, sized for workdays and weekends alike.',
    descriptionAr: 'زوج متناسق باللونين البيج والكريمي، مثالي للعمل ونهاية الأسبوع.',
    price: 149,
    image: 'https://images.pexels.com/photos/36365228/pexels-photo-36365228.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'bags',
  },
  {
    id: 'bag-3',
    name: 'Woven Day Bag',
    nameAr: 'حقيبة يومية منسوجة',
    description: 'Lightweight woven texture with a detachable strap and magnetic closure.',
    descriptionAr: 'خامة منسوجة خفيفة مع حزام قابل للفصل وإغلاق مغناطيسي.',
    price: 98,
    image: 'https://images.pexels.com/photos/8989582/pexels-photo-8989582.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'bags',
  },
  {
    id: 'bag-4',
    name: 'City Backpack',
    nameAr: 'حقيبة ظهر المدينة',
    description: 'Water-resistant canvas with a padded laptop sleeve and leather trim.',
    descriptionAr: 'قماش مقاوم للماء مع جيب مبطن للحاسوب وتفاصيل جلدية.',
    price: 115,
    image: 'https://images.pexels.com/photos/18999337/pexels-photo-18999337.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'New',
    badgeAr: 'جديد',
    category: 'bags',
  },
  {
    id: 'bag-5',
    name: 'Evening Clutch',
    nameAr: 'حقيبة سهرة',
    description: 'A structured mini bag with croc texture and a delicate gold chain.',
    descriptionAr: 'حقيبة صغيرة بتصميم أنيق وقصبة ذهبية رقيقة.',
    price: 76,
    image: 'https://images.pexels.com/photos/27046146/pexels-photo-27046146.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'bags',
  },
  {
    id: 'skincare-1',
    name: 'Amber Ritual Set',
    nameAr: 'طقم العناية العنبري',
    description: 'Three glass-bottled essentials for a calm, grounding evening routine.',
    descriptionAr: 'ثلاث قطع أساسية في زجاج عنبري لروتين مسائي هادئ.',
    price: 64,
    image: 'https://images.pexels.com/photos/7795767/pexels-photo-7795767.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'Bestseller',
    badgeAr: 'الأكثر مبيعاً',
    category: 'skincare',
  },
  {
    id: 'skincare-2',
    name: 'Hydra Serum Duo',
    nameAr: 'ثنائي سيروم الترطيب',
    description: 'Deep hydration and a dewy finish, layered in two lightweight steps.',
    descriptionAr: 'ترطيب عميق ومظهر مشرق على طبقتين خفيفتين.',
    price: 52,
    image: 'https://images.pexels.com/photos/16233812/pexels-photo-16233812.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'skincare',
  },
  {
    id: 'skincare-3',
    name: 'Velvet Face Cream',
    nameAr: 'كريم الوجه المخملي',
    description: 'Rich, fast-absorbing moisture with a soft matte veil.',
    descriptionAr: 'ترطيب غني وسريع الامتصاص بلمسة نهائية ناعمة.',
    price: 45,
    image: 'https://images.pexels.com/photos/8076229/pexels-photo-8076229.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'skincare',
  },
  {
    id: 'sneakers-1',
    name: 'Cloud Court Sneakers',
    nameAr: 'حذاء كلاود كورت',
    description: 'Cushioned white leather uppers on a featherlight sole.',
    descriptionAr: 'جلد أبيض ناعم على نعل خفيف جداً لراحة طوال اليوم.',
    price: 88,
    image: 'https://images.pexels.com/photos/18110858/pexels-photo-18110858.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'New',
    badgeAr: 'جديد',
    category: 'shoes',
  },
  {
    id: 'gloves-1',
    name: 'Cozy Knit Mittens',
    nameAr: 'قفازات صوف دافئة',
    description: 'Chunky ribbed knit with a fleece lining for the coldest mornings.',
    descriptionAr: 'تريكو سميك مع بطانة دافئة لأبرد الأيام.',
    price: 32,
    image: 'https://images.pexels.com/photos/19522590/pexels-photo-19522590.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'accessories',
  },
  {
    id: 'baby-1',
    name: 'Bunny & Bloom Cushion',
    nameAr: 'وسادة الأرنب والزهرة',
    description: 'A nursery-soft plush set in blush and cream tones.',
    descriptionAr: 'طقم قطط ناعم بألوان وردية وكريمية لغرفة الأطفال.',
    price: 39,
    image: 'https://images.pexels.com/photos/4887110/pexels-photo-4887110.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'home',
  },
  {
    id: 'skincare-4',
    name: 'Rosewater Mist',
    nameAr: 'رشاش ماء الورد',
    description: 'A fine, refreshing veil of rosewater for midday revivals.',
    descriptionAr: 'رشاش ناعم من ماء الورد للانتعاش في منتصف اليوم.',
    price: 28,
    image: 'https://images.pexels.com/photos/6168343/pexels-photo-6168343.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'skincare',
  },
];

export const categories = [
  { id: 'all', label: 'All', labelAr: 'الكل' },
  { id: 'bags', label: 'Bags', labelAr: 'الحقائب' },
  { id: 'skincare', label: 'Skincare', labelAr: 'العناية بالبشرة' },
  { id: 'shoes', label: 'Shoes', labelAr: 'الأحذية' },
  { id: 'accessories', label: 'Accessories', labelAr: 'الإكسسوارات' },
  { id: 'home', label: 'Home', labelAr: 'المنزل' },
];
