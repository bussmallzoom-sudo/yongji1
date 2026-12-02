/**
 * 永吉床墊產品分類與全站共用常數
 */
export const CATEGORIES = [
  { id: 'all', name: '全部展示床款（9 款）', desc: '現場實際試躺比較，詳細尺寸歡迎到店或 LINE 詢問' },
]

export const LINE_URL = 'https://line.me/ti/p/~h668899'
export const STORE_PHONE_DISPLAY = '02-8941-4197'
export const STORE_PHONE_TEL = 'tel:0289414197'
export const STORE_ADDRESS = '新北市永和區中正路18號'
export const STORE_HOURS = '營業時間 11:00～20:00，沒有固定公休，歡迎直接來店，也可以先 LINE 詢問'
export const STORE_MAP_URL = 'https://www.google.com/maps/search/?api=1&query=新北市永和區中正路18號'

/**
 * 自動補上部署基底路徑（相容根目錄與 GitHub Pages 子路徑 /yongji1/）
 */
export function assetUrl(path) {
  const base = import.meta.env.BASE_URL || '/'
  const clean = path.replace(/^\/+/, '')
  return `${base}${clean}`
}

/**
 * 永吉床墊 9 款真實展示床款資料
 * 規範：
 * - 「獨立筒」僅寫在山景與布萊特
 * - 「側邊加強封框」僅寫在布萊特
 * - 其餘 7 款僅呈現名稱、價格與照片，不沿用舊網站規格
 */
export const PRODUCTS = [
  {
    id: 'shan-jing',
    slug: 'shan-jing',
    name: '山景',
    subtitle: '硬式獨立筒・日本進口記憶膠＋比利時乳膠・調溫面布',
    category: 'featured',
    badge: '新款實拍',
    price: 28800,
    firmness: '硬式獨立筒・調溫舒適',
    images: [
      assetUrl('/images/bed-shanjing-01.jpg'),
      assetUrl('/images/bed-shanjing-02.jpg'),
      assetUrl('/images/bed-shanjing-03.jpg'),
    ],
    highlights: [
      '硬式獨立筒結構，提供紮實穩定的支撐表現',
      '日本進口記憶膠搭配比利時乳膠，兼顧服貼與Q彈回彈',
      '表層採用調溫面布，維持清爽舒適的睡眠體感',
    ],
    variants: [
      { id: 'standard', name: '門市展示價格', size: '其他尺寸歡迎到店或 LINE 詢問', price: 28800 },
    ],
    specs: [
      { label: '彈簧結構', value: '硬式獨立筒' },
      { label: '舒適層', value: '日本進口記憶膠 ＋ 比利時乳膠' },
      { label: '表布材質', value: '調溫面布' },
      { label: '款式狀態', value: '新款・永和中正店實拍展示中' },
    ],
    description:
      '新款「山景」採用硬式獨立筒結構，結合日本進口記憶膠與比利時乳膠，表布選用調溫面布。歡迎直接到永和中正店現場試躺感受，或先透過 LINE（h668899）詢問尺寸與細節。',
  },
  {
    id: 'bright',
    slug: 'bright',
    name: '布萊特',
    subtitle: '硬式獨立筒・記憶膠＋馬來西亞乳膠・側邊加強封框',
    category: 'featured',
    badge: '新款・店裡最暢銷',
    price: 13800,
    firmness: '硬式獨立筒・側邊加強封框',
    images: [
      assetUrl('/images/bed-bright-01.jpg'),
      assetUrl('/images/bed-bright-02.jpg'),
      assetUrl('/images/bed-bright-04.jpg'),
      assetUrl('/images/bed-bright-03.jpg'),
    ],
    highlights: [
      '店裡最暢銷新款，深受多數來店客人青睞',
      '硬式獨立筒搭配記憶膠與馬來西亞乳膠，支撐與包覆兼具',
      '專屬側邊加強封框設計，坐床緣或靠近床邊依然穩固',
    ],
    variants: [
      { id: 'standard', name: '門市展示價格', size: '其他尺寸歡迎到店或 LINE 詢問', price: 13800 },
    ],
    specs: [
      { label: '彈簧結構', value: '硬式獨立筒' },
      { label: '舒適層', value: '記憶膠 ＋ 馬來西亞乳膠' },
      { label: '床緣設計', value: '側邊加強封框' },
      { label: '門市人氣', value: '新款・店裡最暢銷款' },
    ],
    description:
      '店裡最暢銷的「布萊特」為門市新款，結合硬式獨立筒、記憶膠與馬來西亞乳膠，並具備側邊加強封框設計。歡迎在營業時間 11:00～20:00 直接來店試躺比較。',
  },
  {
    id: 'long-pin',
    slug: 'long-pin',
    name: '龍品',
    subtitle: '門市實拍展示床款・歡迎現場實際試躺',
    category: 'featured',
    badge: '門市實拍',
    price: 14800,
    firmness: '歡迎現場實際試躺體驗',
    images: [
      assetUrl('/images/bed-longpin-01.jpg'),
      assetUrl('/images/bed-longpin-02.jpg'),
    ],
    highlights: [],
    variants: [
      { id: 'standard', name: '門市展示價格', size: '其他尺寸歡迎到店或 LINE 詢問', price: 14800 },
    ],
    specs: [],
    description:
      '「龍品」為永和中正店現場實拍展示床款，詳細睡感與尺寸歡迎直接來店試躺，或透過 LINE（h668899）與闆娘詢問。',
  },
  {
    id: 'sleep-elf',
    slug: 'sleep-elf',
    name: '睡精靈',
    subtitle: '門市展示床款・歡迎現場實際試躺',
    category: 'featured',
    badge: '門市展示',
    price: 13800,
    firmness: '歡迎現場實際試躺體驗',
    images: [assetUrl('/images/bed-sleep-elf.jpg')],
    highlights: [],
    variants: [
      { id: 'standard', name: '門市展示價格', size: '其他尺寸歡迎到店或 LINE 詢問', price: 13800 },
    ],
    specs: [],
    description:
      '「睡精靈」為永吉床墊門市展示床款，歡迎在營業時間 11:00～20:00 直接來店試躺，或先加入 LINE（h668899）詢問尺寸與細節。',
  },
  {
    id: 'miro',
    slug: 'miro',
    name: '米羅',
    subtitle: '門市展示床款・歡迎現場實際試躺',
    category: 'featured',
    badge: '門市展示',
    price: 25800,
    firmness: '歡迎現場實際試躺體驗',
    images: [assetUrl('/images/bed-miro.jpg')],
    highlights: [],
    variants: [
      { id: 'standard', name: '門市展示價格', size: '其他尺寸歡迎到店或 LINE 詢問', price: 25800 },
    ],
    specs: [],
    description:
      '「米羅」為永吉床墊門市展示床款，歡迎在營業時間 11:00～20:00 直接來店試躺，或先加入 LINE（h668899）詢問尺寸與細節。',
  },
  {
    id: 'venus',
    slug: 'venus',
    name: '維納斯',
    subtitle: '門市展示床款・歡迎現場實際試躺',
    category: 'featured',
    badge: '門市展示',
    price: 16800,
    firmness: '歡迎現場實際試躺體驗',
    images: [assetUrl('/images/bed-venus.jpg')],
    highlights: [],
    variants: [
      { id: 'standard', name: '門市展示價格', size: '其他尺寸歡迎到店或 LINE 詢問', price: 16800 },
    ],
    specs: [],
    description:
      '「維納斯」為永吉床墊門市展示床款，歡迎在營業時間 11:00～20:00 直接來店試躺，或先加入 LINE（h668899）詢問尺寸與細節。',
  },
  {
    id: 'oscar',
    slug: 'oscar',
    name: '奧斯卡',
    subtitle: '門市展示床款・歡迎現場實際試躺',
    category: 'featured',
    badge: '門市展示',
    price: 11800,
    firmness: '歡迎現場實際試躺體驗',
    images: [assetUrl('/images/bed-oscar.jpg')],
    highlights: [],
    variants: [
      { id: 'standard', name: '門市展示價格', size: '其他尺寸歡迎到店或 LINE 詢問', price: 11800 },
    ],
    specs: [],
    description:
      '「奧斯卡」為永吉床墊門市展示床款，歡迎在營業時間 11:00～20:00 直接來店試躺，或先加入 LINE（h668899）詢問尺寸與細節。',
  },
  {
    id: 'sunflower',
    slug: 'sunflower',
    name: '向日葵',
    subtitle: '門市展示床款・歡迎現場實際試躺',
    category: 'featured',
    badge: '門市展示',
    price: 7800,
    firmness: '歡迎現場實際試躺體驗',
    images: [assetUrl('/images/bed-sunflower.jpg')],
    highlights: [],
    variants: [
      { id: 'standard', name: '門市展示價格', size: '其他尺寸歡迎到店或 LINE 詢問', price: 7800 },
    ],
    specs: [],
    description:
      '「向日葵」為永吉床墊門市展示床款，歡迎在營業時間 11:00～20:00 直接來店試躺，或先加入 LINE（h668899）詢問尺寸與細節。',
  },
  {
    id: 'mambo',
    slug: 'mambo',
    name: '漫波',
    subtitle: '門市展示床款・歡迎現場實際試躺',
    category: 'featured',
    badge: '門市展示',
    price: 33800,
    firmness: '歡迎現場實際試躺體驗',
    images: [assetUrl('/images/bed-mambo.jpg')],
    highlights: [],
    variants: [
      { id: 'standard', name: '門市展示價格', size: '其他尺寸歡迎到店或 LINE 詢問', price: 33800 },
    ],
    specs: [],
    description:
      '「漫波」為永吉床墊門市展示床款，歡迎在營業時間 11:00～20:00 直接來店試躺，或先加入 LINE（h668899）詢問尺寸與細節。',
  },
]

/**
 * 永吉床墊體驗門市資料（永和中正店）
 */
export const STORES = [
  {
    id: 'yonghe-zhongzheng',
    region: '新北永和',
    name: '永吉床墊｜永和中正店',
    address: '新北市永和區中正路18號',
    hours: STORE_HOURS,
    phone: '02-8941-4197',
    features: ['闆娘一對一縮小選床範圍', '9 款展示床款現場試躺', '不急著推銷・實際躺過再決定'],
    image: assetUrl('/images/store-front.jpg'),
  },
]

/**
 * 格式化新台幣價格
 */
export function formatNTD(amount) {
  if (!amount || Number(amount) <= 0) {
    return '價格以門市與 LINE 報價為準'
  }
  return `NT$ ${Number(amount).toLocaleString('zh-TW')}`
}
