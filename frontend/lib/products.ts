export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  longDescription: string;
  occasions: string[];
  colors: string[];
  stems: number;
  freshness: string;
  features: string[];
}

export const products: Product[] = [
  // Red Roses Collection
  {
    id: 'love-red-roses',
    name: 'Red Passion Love',
    price: 1499,
    image: '/love-red-roses.jpg',
    category: 'Premium Roses',
    description: 'Classic premium red roses bouquet - dozen perfect stems',
    longDescription:
      'Our Red Passion Love arrangement showcases 24 premium grade red roses, each hand-selected for perfection and arranged by our master florists. This timeless classic symbolizes deep love and romance. The roses are sourced from the finest growers globally and arranged with premium eucalyptus and ruscus greenery. Every stem is treated with care to ensure maximum longevity and beauty. Perfect for anniversaries, Valentine\'s Day, proposals, or expressing your deepest affection.',
    occasions: ['Anniversary', 'Valentine\'s Day', 'Romantic Date', 'Proposal'],
    colors: ['Red', 'Green'],
    stems: 24,
    freshness: 'Fresh Cut - 7-10 days',
    features: [
      'Premium grade roses',
      'Hand-tied arrangement',
      'Includes floral food',
      'Complimentary greeting card',
      'Same-day delivery available',
    ],
  },
  {
    id: 'pink-roses-bouquet',
    name: 'Pink Elegance',
    price: 1299,
    image: '/pink-roses-bouquet.jpg',
    category: 'Premium Roses',
    description: 'Luxurious pink and white roses with spray roses',
    longDescription:
      'Introducing our Pink Elegance collection - a sophisticated blend of soft pink roses, white spray roses, and premium greenery. This romantic arrangement radiates elegance and grace. Each flower is carefully selected to create a harmonious color palette that speaks of admiration and gratitude. The arrangement is wrapped in elegant cream paper with a silk ribbon, making it a gift that\'s as beautiful to hold as it is to display.',
    occasions: ['Birthday', 'Anniversary', 'Thank You', 'Romantic Gift'],
    colors: ['Pink', 'White', 'Green'],
    stems: 20,
    freshness: 'Fresh Cut - 8-12 days',
    features: [
      'Mix of pink and white roses',
      'Luxury arrangement',
      'Eco-friendly packaging',
      'Free delivery available',
      'Perfect for any elegant occasion',
    ],
  },
  {
    id: 'burgundy-passion',
    name: 'Burgundy Passion',
    price: 1599,
    image: '/burgundy-passion.jpg',
    category: 'Premium Roses',
    description: 'Deep burgundy and wine red roses for passionate moments',
    longDescription:
      'Our Burgundy Passion collection features deep wine-red roses combined with burgundy carnations and dark red calla lilies. This luxurious arrangement exudes romance and sophistication. The rich, deep tones create a dramatic and memorable presentation perfect for those who appreciate luxury and boldness. Each arrangement is customized by our award-winning florists to ensure perfect balance and visual harmony.',
    occasions: ['Anniversary', 'Romantic Evening', 'Special Celebration'],
    colors: ['Burgundy', 'Deep Red', 'Green'],
    stems: 22,
    freshness: 'Fresh Cut - 9-11 days',
    features: [
      'Premium grade burgundy roses',
      'Luxury calla lilies',
      'Designer arrangement',
      'Premium wrapping',
      'Personalized care card',
    ],
  },

  // Tulips Collection
  {
    id: 'spring-season',
    name: 'Spring Season Fresh',
    price: 899,
    image: '/spring-season.jpg',
    category: 'Tulips & Spring Flowers',
    description: 'Fresh spring flowers with tulips, daffodils, and hyacinths',
    longDescription:
      'Celebrate the vibrant energy of spring with our Spring Season Fresh collection. This radiant arrangement combines fresh tulips in soft pastels, cheerful daffodils, and fragrant hyacinths. Spring flowers symbolize renewal, hope, and new beginnings. The combination of these delicate blooms creates a light, airy arrangement that brightens any space. Perfect for welcoming the new season or gifting to someone who loves fresh, natural beauty.',
    occasions: ['Spring Celebration', 'Birthday', 'Housewarming', 'Thank You'],
    colors: ['Pink', 'Yellow', 'Purple', 'Green'],
    stems: 25,
    freshness: 'Fresh Cut - 10-14 days',
    features: [
      'Seasonal spring blooms',
      'Long-lasting flowers',
      'Fragrant hyacinths included',
      'Perfect for Easter',
      'Refreshing natural colors',
    ],
  },
  {
    id: 'peach-paradise',
    name: 'Peach Paradise',
    price: 1099,
    image: '/peach-paradise.jpg',
    category: 'Tulips & Spring Flowers',
    description: 'Stunning peach and coral flowers with warm sunset tones',
    longDescription:
      'Our Peach Paradise arrangement brings the warmth of a golden sunset to your space. Featuring peach roses, coral gerberas, orange lilies, and complementary foliage, this arrangement radiates warmth and happiness. The warm color palette creates a cozy, inviting atmosphere perfect for any celebration. Each flower is selected for its color harmony and longevity, ensuring this arrangement stays beautiful for weeks.',
    occasions: ['Birthday', 'Congratulations', 'Warm Wishes', 'Celebration'],
    colors: ['Peach', 'Coral', 'Orange', 'Green'],
    stems: 23,
    freshness: 'Fresh Cut - 9-12 days',
    features: [
      'Warm sunset tones',
      'Premium gerberas',
      'Long-lasting arrangement',
      'Visually stunning',
      'Uplifting color palette',
    ],
  },

  // Sunflowers & Yellow Collection
  {
    id: 'yellow-sunshine',
    name: 'Yellow Sunshine Delight',
    price: 899,
    image: '/yellow-sunshine.jpg',
    category: 'Sunflowers & Bright Flowers',
    description: 'Bright cheerful yellow flowers spreading joy and happiness',
    longDescription:
      'Brighten anyone\'s day with our Yellow Sunshine Delight collection. This radiant arrangement features premium yellow roses, golden gerberas, and sunny sunflowers combined with vibrant green foliage. Yellow flowers symbolize happiness, joy, and friendship. This arrangement is guaranteed to lift spirits and bring a smile to anyone\'s face. Perfect for birthdays, congratulations, or simply spreading positivity.',
    occasions: ['Birthday', 'Congratulations', 'Friendship', 'Get Well'],
    colors: ['Yellow', 'Gold', 'Green'],
    stems: 18,
    freshness: 'Fresh Cut - 10-14 days',
    features: [
      'Large beautiful blooms',
      'Long-lasting freshness',
      'Cheerful and vibrant',
      'Perfect bouquet size',
      'Guaranteed happiness',
    ],
  },
  {
    id: 'congratulations-gold',
    name: 'Success in Gold',
    price: 1199,
    image: '/congratulations-gold.jpg',
    category: 'Sunflowers & Bright Flowers',
    description: 'Gold and yellow celebration arrangement for success',
    longDescription:
      'Celebrate their achievement with our Success in Gold arrangement. This luxurious collection features golden roses, yellow chrysanthemums, and premium yellow blooms representing success and prosperity. The arrangement is designed to make a statement and show your pride in their accomplishments. Perfect for celebrating promotions, graduations, business success, or any major achievement worth celebrating.',
    occasions: ['Congratulations', 'Promotion', 'Graduation', 'Business Success'],
    colors: ['Gold', 'Yellow', 'Green'],
    stems: 20,
    freshness: 'Fresh Cut - 9-11 days',
    features: [
      'Premium golden tones',
      'Success celebration',
      'Large impressive bouquet',
      'Premium presentation',
      'Perfect for milestones',
    ],
  },

  // White & Elegant Collection
  {
    id: 'white-elegance',
    name: 'White Elegance & Grace',
    price: 1399,
    image: '/white-elegance.jpg',
    category: 'White & Luxury Flowers',
    description: 'Premium white wedding flowers for elegant occasions',
    longDescription:
      'Experience pure elegance with our White Elegance & Grace collection. This sophisticated arrangement features pristine white lilies, premium white roses, and delicate baby\'s breath combined with luxury green foliage. White flowers symbolize purity, grace, and new beginnings. This arrangement is perfect for weddings, anniversaries, or any occasion requiring refined elegance. Each flower is hand-selected for perfect form and unblemished beauty.',
    occasions: ['Wedding', 'Bridal Shower', 'Sympathy', 'New Beginnings'],
    colors: ['White', 'Cream', 'Green'],
    stems: 25,
    freshness: 'Fresh Cut - 9-12 days',
    features: [
      'Premium white lilies',
      'Luxurious arrangement',
      'Wedding quality',
      'Perfect for bridal',
      'Sophisticated design',
    ],
  },
  {
    id: 'blush-romance',
    name: 'Blush Romance',
    price: 1249,
    image: '/blush-romance.jpg',
    category: 'White & Luxury Flowers',
    description: 'Soft blush pink and cream flowers for romance',
    longDescription:
      'Our Blush Romance collection brings soft, romantic elegance to any space. Featuring pale pink roses, white lilies, peach carnations, and complementary foliage in creamy tones, this arrangement whispers of romance and tenderness. Each flower is selected for its delicate color and soft appearance. This is the perfect arrangement for expressing affection, celebrating engagement, or creating a romantic atmosphere.',
    occasions: ['Engagement', 'Romantic Dinner', 'Anniversary', 'Proposal'],
    colors: ['Blush Pink', 'Cream', 'White', 'Green'],
    stems: 24,
    freshness: 'Fresh Cut - 8-11 days',
    features: [
      'Romantic color palette',
      'Delicate blooms',
      'Premium arrangement',
      'Perfect for romance',
      'Luxurious presentation',
    ],
  },
  {
    id: 'sympathy-white',
    name: 'Serene Peace',
    price: 1599,
    image: '/sympathy-white.jpg',
    category: 'White & Luxury Flowers',
    description: 'Peaceful white arrangement for sympathy and remembrance',
    longDescription:
      'Our Serene Peace arrangement offers gentle comfort during difficult times. This sympathetic collection features serene white lilies, white roses, pristine chrysanthemums, and soft green foliage. White flowers express condolences, sympathy, and respect. This arrangement is designed to provide comfort and show your heartfelt support. Each element is arranged with care and sensitivity, creating a peaceful tribute.',
    occasions: ['Sympathy', 'Condolences', 'Remembrance', 'Funeral'],
    colors: ['White', 'Cream', 'Green'],
    stems: 26,
    freshness: 'Fresh Cut - 9-12 days',
    features: [
      'Sympathy arrangement',
      'Peaceful design',
      'Respectful tribute',
      'Premium quality',
      'Comforting presence',
    ],
  },

  // Purple & Lavender Collection
  {
    id: 'lavender-dreams',
    name: 'Lavender Dreams',
    price: 1149,
    image: '/lavender-dreams.jpg',
    category: 'Purple & Exotic Flowers',
    description: 'Beautiful purple lavender flowers for sophisticated taste',
    longDescription:
      'Dive into the luxurious world of our Lavender Dreams collection. Featuring purple orchids, lavender roses, elegant purple carnations, and premium foliage, this arrangement exudes sophistication and mystery. Purple flowers symbolize grace, elegance, and enchantment. This sophisticated arrangement is perfect for those who appreciate unique, refined beauty. Each arrangement is a masterpiece created by our award-winning floral artists.',
    occasions: ['Luxury Gift', 'Sophisticated Celebration', 'Special Friend', 'Admiration'],
    colors: ['Purple', 'Lavender', 'Green'],
    stems: 22,
    freshness: 'Fresh Cut - 10-14 days',
    features: [
      'Exotic purple orchids',
      'Lavender roses included',
      'Sophisticated design',
      'Premium presentation',
      'Unique color palette',
    ],
  },
  {
    id: 'premium-orchid',
    name: 'Exotic Orchid Paradise',
    price: 1899,
    image: '/premium-orchid.jpg',
    category: 'Purple & Exotic Flowers',
    description: 'Premium exotic orchid collection for the sophisticated',
    longDescription:
      'Our Exotic Orchid Paradise represents the pinnacle of luxury and sophistication. This collection features multiple varieties of premium exotic orchids in stunning purple, pink, and white tones combined with luxury tropical foliage. Orchids symbolize beauty, luxury, strength, and exotic elegance. This is the ultimate luxury gift for those who appreciate rare, exquisite flowers. Each orchid is a premium specimen personally selected by our master florists.',
    occasions: ['Luxury Gift', 'Executive Gift', 'VIP Celebration', 'Special Person'],
    colors: ['Purple', 'Pink', 'White', 'Green'],
    stems: 18,
    freshness: 'Fresh Cut - 14-21 days',
    features: [
      'Exotic premium orchids',
      'Ultra-long lasting',
      'Luxury presentation',
      'Care guide included',
      'Ultimate luxury gift',
    ],
  },

  // Mixed Bouquets
  {
    id: 'rainbow-mix',
    name: 'Rainbow Celebration',
    price: 1349,
    image: '/rainbow-mix.jpg',
    category: 'Mixed Bouquets',
    description: 'Vibrant rainbow mixed flowers for celebrations',
    longDescription:
      'Celebrate life in full color with our Rainbow Celebration arrangement. This vibrant bouquet features premium gerberas, roses, tulips in red, orange, yellow, pink, and purple tones, creating a stunning rainbow effect. The diversity of colors represents joy, celebration, and the beauty of life itself. Perfect for birthdays, celebrations, or spreading happiness to anyone who loves bright, energetic arrangements.',
    occasions: ['Birthday', 'Celebration', 'Housewarming', 'Congratulations'],
    colors: ['Red', 'Orange', 'Yellow', 'Pink', 'Purple', 'Green'],
    stems: 28,
    freshness: 'Fresh Cut - 8-11 days',
    features: [
      'Vibrant rainbow colors',
      'Multiple flower varieties',
      'Celebration bouquet',
      'Premium gerberas',
      'Joyful design',
    ],
  },
  {
    id: 'garden-mix',
    name: 'Garden Paradise Mix',
    price: 1199,
    image: '/garden-mix.jpg',
    category: 'Mixed Bouquets',
    description: 'Lush garden-style mixed flowers with natural beauty',
    longDescription:
      'Our Garden Paradise Mix brings the beauty of a secret garden to your space. This lush arrangement features premium roses, carnations, alstroemeria, premium ferns, and complementary greenery in a natural, garden-like style. The arrangement celebrates the beauty of nature with its organic composition and harmonious color palette. Perfect for anyone who loves natural beauty and botanical aesthetics.',
    occasions: ['Any Occasion', 'Housewarming', 'Thank You', 'Friendship'],
    colors: ['Mixed Pastels', 'Green', 'White', 'Cream'],
    stems: 30,
    freshness: 'Fresh Cut - 10-14 days',
    features: [
      'Natural garden style',
      'Multiple flower varieties',
      'Lush greenery',
      'Long-lasting mix',
      'Botanical beauty',
    ],
  },

  // Occasion-Specific Collections
  {
    id: 'anniversary-special',
    name: 'Anniversary Jubilee',
    price: 1499,
    image: '/anniversary-special.jpg',
    category: 'Anniversary Collection',
    description: 'Romantic anniversary flowers for celebrating love',
    longDescription:
      'Celebrate your love story with our Anniversary Jubilee collection. This romantic arrangement features deep red and champagne roses combined with premium baby\'s breath and luxury foliage. The combination of rich reds and soft champagne tones represents passion and elegance. This arrangement is designed to commemorate your special milestone and express your enduring love. Each stem is carefully selected to create a harmonious, romantic presentation.',
    occasions: ['Anniversary', 'Romantic Celebration', 'Milestone Celebration'],
    colors: ['Red', 'Champagne', 'White', 'Green'],
    stems: 24,
    freshness: 'Fresh Cut - 8-10 days',
    features: [
      'Romantic color combination',
      'Premium roses included',
      'Anniversary special',
      'Elegant presentation',
      'Perfect milestone gift',
    ],
  },
  {
    id: 'birthday-festive',
    name: 'Birthday Festive Joy',
    price: 1099,
    image: '/birthday-festive.jpg',
    category: 'Birthday Collection',
    description: 'Festive colorful birthday arrangement for celebrations',
    longDescription:
      'Make their birthday special with our Birthday Festive Joy arrangement. This vibrant bouquet features mixed bright flowers including gerberas, roses in multiple colors, and premium blooms that celebrate the joy of birthday. The arrangement is designed to brighten the day and create a festive, celebratory mood. Perfect for adding to birthday cakes, decorating party spaces, or presenting as the main birthday gift.',
    occasions: ['Birthday', 'Birthday Celebration', 'Party'],
    colors: ['Red', 'Orange', 'Yellow', 'Pink', 'Purple'],
    stems: 24,
    freshness: 'Fresh Cut - 9-12 days',
    features: [
      'Festive colors',
      'Birthday special',
      'Multiple flower types',
      'Celebration bouquet',
      'Bright and cheerful',
    ],
  },
  {
    id: 'get-well-soon',
    name: 'Get Well & Healing',
    price: 999,
    image: '/get-well-soon.jpg',
    category: 'Get Well Collection',
    description: 'Cheerful get well soon arrangement with bright flowers',
    longDescription:
      'Send healing wishes with our Get Well & Healing arrangement. This cheerful bouquet features bright yellow sunflowers, orange gerberas, pink carnations, and complementary foliage designed to lift spirits and promote positivity. Bright flowers are known to have therapeutic effects and boost mood. This arrangement brings sunshine to recovery days and shows your care and support.',
    occasions: ['Get Well Soon', 'Recovery', 'Hospital Visit'],
    colors: ['Yellow', 'Orange', 'Pink', 'Green'],
    stems: 20,
    freshness: 'Fresh Cut - 10-13 days',
    features: [
      'Mood-boosting colors',
      'Healing arrangement',
      'Cheerful flowers',
      'Therapeutic beauty',
      'Support message',
    ],
  },
  {
    id: 'thank-you-flowers',
    name: 'Gratitude Elegance',
    price: 1099,
    image: '/thank-you-flowers.jpg',
    category: 'Thank You Collection',
    description: 'Elegant thank you arrangement in sophisticated tones',
    longDescription:
      'Express your deepest gratitude with our Gratitude Elegance collection. This sophisticated arrangement features soft cream, peach, and pink flowers including premium roses, carnations, and complementary foliage. The arrangement is designed with elegance and appreciation in mind. Perfect for thanking mentors, colleagues, friends, or anyone special who deserves recognition.',
    occasions: ['Thank You', 'Gratitude', 'Appreciation'],
    colors: ['Cream', 'Peach', 'Pink', 'Green'],
    stems: 22,
    freshness: 'Fresh Cut - 9-12 days',
    features: [
      'Elegant color palette',
      'Sophisticated design',
      'Gratitude expression',
      'Premium arrangement',
      'Appreciation bouquet',
    ],
  },
  {
    id: 'new-baby',
    name: 'New Baby Blessings',
    price: 899,
    image: '/new-baby.jpg',
    category: 'New Baby Collection',
    description: 'Delicate pastel flowers for welcoming new arrivals',
    longDescription:
      'Welcome the bundle of joy with our New Baby Blessings collection. This delicate arrangement features soft pastel colors including light pink and white flowers with tender baby\'s breath and gentle foliage. The soft, tender aesthetic celebrates the arrival of a precious new life. This arrangement is perfect for hospital visits, new parent gifts, or welcoming celebrations.',
    occasions: ['New Baby', 'Baby Shower', 'Welcome Baby', 'Baby Congratulations'],
    colors: ['Soft Pink', 'White', 'Cream', 'Green'],
    stems: 18,
    freshness: 'Fresh Cut - 8-11 days',
    features: [
      'Soft pastel colors',
      'Tender blooms',
      'Baby-safe arrangement',
      'Delicate beauty',
      'New arrival gift',
    ],
  },

  // Tropical & Exotic
  {
    id: 'tropical-exotic',
    name: 'Tropical Exotic Escape',
    price: 1699,
    image: '/tropical-exotic.jpg',
    category: 'Exotic & Tropical',
    description: 'Exotic tropical flowers for adventurous spirits',
    longDescription:
      'Transport yourself to paradise with our Tropical Exotic Escape collection. Featuring exotic birds of paradise, vibrant anthuriums, tropical orchids, and premium tropical foliage, this arrangement brings the beauty of distant islands to your space. The bright, vibrant colors and unique flower forms create an unforgettable visual experience. Perfect for those who love adventure, travel, and unique beauty.',
    occasions: ['Travel Gift', 'Tropical Celebration', 'Exotic Gift', 'Adventure'],
    colors: ['Red', 'Orange', 'Yellow', 'Green', 'Bright Mix'],
    stems: 20,
    freshness: 'Fresh Cut - 12-16 days',
    features: [
      'Exotic tropical flowers',
      'Unique flower forms',
      'Long-lasting arrangement',
      'Tropical atmosphere',
      'Adventure-inspired',
    ],
  },

  // Premium Collections
  {
    id: 'premium-romance',
    name: 'Supreme Romance Collection',
    price: 2499,
    image: '/love-red-roses.jpg',
    category: 'Premium Luxury',
    description: 'Supreme luxury arrangement for the most special moments',
    longDescription:
      'Our Supreme Romance Collection represents the absolute pinnacle of luxury flower arrangements. Featuring 50 premium grade red roses, premium white lilies, premium exotic orchids, and luxury tropical foliage, this arrangement is a statement of ultimate love and devotion. Each flower is personally selected by our master florist. This is the ultimate luxury gift for those you cherish most. Perfect for engagements, anniversaries, and once-in-a-lifetime moments.',
    occasions: ['Engagement', 'Wedding Anniversary', 'Proposal', 'Ultimate Love Declaration'],
    colors: ['Red', 'White', 'Purple', 'Green', 'Luxury Mix'],
    stems: 50,
    freshness: 'Fresh Cut - 10-14 days',
    features: [
      'Supreme luxury bouquet',
      'Premium roses included',
      'Exotic orchids included',
      'Master florist created',
      'Ultimate luxury gift',
    ],
  },
];

export const occasions = [
  { id: 'birthday', label: 'Birthday', icon: '🎂' },
  { id: 'anniversary', label: 'Anniversary', icon: '💑' },
  { id: 'wedding', label: 'Wedding', icon: '💒' },
  { id: 'romantic', label: 'Romantic Date', icon: '💕' },
  { id: 'congratulations', label: 'Congratulations', icon: '🎉' },
  { id: 'getwell', label: 'Get Well Soon', icon: '💙' },
  { id: 'sympathy', label: 'Sympathy', icon: '🕊️' },
  { id: 'thank-you', label: 'Thank You', icon: '🙏' },
  { id: 'friendship', label: 'Friendship', icon: '🤝' },
  { id: 'apology', label: 'Apology', icon: '💐' },
  { id: 'new-baby', label: 'New Baby', icon: '👶' },
  { id: 'graduation', label: 'Graduation', icon: '🎓' },
  { id: 'promotion', label: 'Promotion', icon: '🚀' },
  { id: 'just-because', label: 'Just Because', icon: '✨' },
];

export const occasionMessages: Record<string, string[]> = {
  birthday: [
    'Make their day extra special with flowers!',
    'Birthdays deserve beautiful blooms.',
    'Celebrate with our festive arrangements.',
  ],
  anniversary: [
    'Express your eternal love with premium roses.',
    'Mark your love story with elegant flowers.',
    'Celebrate years of togetherness.',
  ],
  wedding: [
    'Perfect for the most special day.',
    'Let flowers say "I do" for you.',
    'Bridal elegance and sophistication.',
  ],
  romantic: [
    'Sweep them off their feet.',
    'Romance in full bloom.',
    'Love expressed through flowers.',
  ],
  congratulations: [
    'Celebrate their amazing achievement!',
    'Success deserves beautiful flowers.',
    'Cheers to their victory!',
  ],
  getwell: [
    'Brighten their recovery with colorful blooms.',
    'Sending healing wishes with flowers.',
    'Feel better surrounded by beauty.',
  ],
  sympathy: [
    'Express your heartfelt condolences.',
    'Gentle comfort in floral form.',
    'Words of care and remembrance.',
  ],
  'thank-you': [
    'Show your gratitude beautifully.',
    'Thank you never looked better.',
    'Appreciation in full bloom.',
  ],
  friendship: [
    'Celebrate your bond with flowers.',
    'Friends like you deserve bouquets!',
    'Friendship in every petal.',
  ],
  apology: [
    'Make amends with beauty.',
    'Sorry, said with flowers.',
    'Let flowers mend bridges.',
  ],
  'new-baby': [
    'Welcome the bundle of joy!',
    'New beginnings, new blooms.',
    'Celebrate the newest arrival.',
  ],
  graduation: [
    'Celebrate this major milestone!',
    'Success blooms with flowers.',
    'Onwards to new adventures!',
  ],
  promotion: [
    'Celebrate career success!',
    'Rising to new heights deserves flowers.',
    'Professional excellence in bloom.',
  ],
  'just-because': [
    'Sometimes the best reason is just because.',
    'Spread unexpected joy.',
    'Brighten someone\'s ordinary day.',
  ],
};
