<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Tag,
  MessageCircle,
  Check,
  X,
  HeartHandshake,
} from 'lucide-vue-next'
import { PRODUCTS, LINE_URL, STORE_ADDRESS, STORE_PHONE_DISPLAY, assetUrl, formatNTD } from '../data/products'

const featuredModels = PRODUCTS.slice(0, 3)
const selectedFeatured = ref(featuredModels[0])
const shortlistProducts = PRODUCTS

const springsTrack = ref(null)
const sensesTrack = ref(null)

function scrollTrack(trackEl, direction) {
  if (!trackEl) return
  trackEl.scrollBy({ left: direction * 420, behavior: 'smooth' })
}

// 門市睡感與特色介紹（僅山景、布萊特提及獨立筒）
const springCards = [
  {
    num: '01',
    tag: '山景・28,800',
    title: '硬式獨立筒・調溫面布',
    desc: '新款「山景」結合硬式獨立筒、日本進口記憶膠與比利時乳膠，表層採用調溫面布。',
    image: assetUrl('/images/bed-shanjing-01.jpg'),
    wide: true,
  },
  {
    num: '02',
    tag: '布萊特・13,800',
    title: '店裡最暢銷・側邊加強封框',
    desc: '新款「布萊特」採用硬式獨立筒、記憶膠與馬來西亞乳膠，並具備側邊加強封框設計。',
    image: assetUrl('/images/bed-bright-01.jpg'),
  },
  {
    num: '03',
    tag: '龍品・14,800',
    title: '門市實拍展示床款',
    desc: '永和中正店現場實拍展示中，歡迎到店親自試躺感受不同床款的差異。',
    image: assetUrl('/images/bed-longpin-01.jpg'),
  },
  {
    num: '04',
    tag: '一對一試躺',
    title: '9 款床墊現場慢慢比較',
    desc: '營業時間 11:00～20:00，沒有固定公休，歡迎直接來店，也可以先 LINE 詢問。',
    image: assetUrl('/images/store-front.jpg'),
  },
]

// 選床三步驟（先聊感受 → 縮小選項 → 慢慢試躺）
const sensesCards = [
  {
    num: '01',
    tag: '先聊感受',
    title: '說說現在睡起來哪裡不習慣',
    desc: '不需要先背材質或硬度名詞！先告訴闆娘目前睡的床、常見睡姿與最在意的問題，從真實體感出發。',
    image: assetUrl('/images/store-wall.jpg'),
    wide: true,
  },
  {
    num: '02',
    tag: '縮小選項',
    title: '9 款精選床墊，快速找到方向',
    desc: '從門市 9 款真實展示床款中縮小範圍，不盲目試躺，直接對比最適合你的幾張床。',
    image: assetUrl('/images/bed-shanjing-02.jpg'),
  },
  {
    num: '03',
    tag: '慢慢試躺',
    title: '用同樣姿勢比較，再放心決定',
    desc: '材質會解釋、差異會陪你試；真正要留下的，是每天都願意躺回去的舒服感受。',
    image: assetUrl('/images/store-corner.jpg'),
  },
]

// 常見問題
const activeFaqTab = ref('到店前必看')
const faqTabs = ['到店前必看', '床款與設計', '門市與試躺']
const faqMap = {
  到店前必看: [
    {
      q: '01 第一次到店，要怎麼開始試躺？',
      a: '營業時間 11:00～20:00，沒有固定公休，歡迎直接來永和中正店！也可以先用 LINE（h668899）告訴闆娘目前睡的床、常見睡姿與在意的問題，再到店從少量候選床款開始比較。',
    },
    {
      q: '02 不知道自己喜歡硬床還是軟床，也可以問嗎？',
      a: '可以！你不需要先懂材質或硬度名詞，只要描述現在的床睡起來哪裡不習慣，闆娘會協助整理比較方向，「不急著賣你，先陪你選對」。',
    },
    {
      q: '03 夫妻兩人的睡感不同，怎麼選？',
      a: '先把兩人的睡姿體感、與彼此最不能接受的感受分開說清楚，再一起到店用相同順序比較，可先透過 LINE（h668899）說明需求。',
    },
    {
      q: '04 哪些床款目前可以試躺？',
      a: '門市展示山景、布萊特、龍品、睡精靈、米羅、維納斯、奧斯卡、向日葵、漫波共 9 款床墊，歡迎直接來店或先透過 LINE（h668899）確認。',
    },
    {
      q: '05 不同尺寸的價格怎麼確認？',
      a: '網站上已標示各款參考價格，其他尺寸與細節歡迎直接到店詢問，或透過 LINE（h668899）向闆娘確認。',
    },
  ],
  床款與設計: [
    {
      q: 'Q. 有硬式獨立筒的床款嗎？',
      a: '有的！新款「山景」（28,800）與店裡最暢銷的「布萊特」（13,800）皆採用硬式獨立筒，歡迎來永和中正店實際試躺比較兩款的差異。',
    },
    {
      q: 'Q. 哪一款有側邊加強封框設計？',
      a: '店裡最暢銷的新款「布萊特」（13,800）具備側邊加強封框設計，坐在床緣穿鞋或靠邊睡眠時都更穩固，歡迎到店親自坐坐看。',
    },
  ],
  門市與試躺: [
    {
      q: 'Q. 需要先預約嗎？營業時間是什麼時候？',
      a: '營業時間 11:00～20:00，沒有固定公休，歡迎直接來店，也可以先 LINE（h668899）詢問或撥打 02-8941-4197。',
    },
  ],
}

const chatOpen = ref(false)
</script>

<template>
  <div class="bg-[#fcfbf8] text-[#2b2b29]">
    <!-- 第二層：產品專屬子導覽列 -->
    <div class="sticky top-14 z-40 bg-white/95 backdrop-blur-md border-b border-[#e6e2da]">
      <div class="w-full px-4 sm:px-8 lg:px-12 h-14 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <a href="#story" class="px-4 py-1.5 rounded-full border border-[#d1d5db] hover:border-[#3f6a4d] bg-white text-xs text-[#2b2b29] whitespace-nowrap transition-colors">
            怎麼選床
          </a>
          <a href="#collection" class="px-4 py-1.5 rounded-full border border-[#d1d5db] hover:border-[#3f6a4d] bg-white text-xs text-[#2b2b29] whitespace-nowrap transition-colors">
            主力床墊
          </a>
          <a href="#springs" class="px-4 py-1.5 rounded-full border border-[#d1d5db] hover:border-[#3f6a4d] bg-white text-xs text-[#2b2b29] whitespace-nowrap transition-colors">
            睡感介紹
          </a>
          <a href="#edge" class="px-4 py-1.5 rounded-full border border-[#d1d5db] hover:border-[#3f6a4d] bg-white text-xs text-[#2b2b29] whitespace-nowrap transition-colors">
            布萊特側邊封框
          </a>
          <a href="#faq" class="px-4 py-1.5 rounded-full border border-[#d1d5db] hover:border-[#3f6a4d] bg-white text-xs text-[#2b2b29] whitespace-nowrap transition-colors">
            常見問題
          </a>
        </div>

        <div class="flex items-center gap-3 shrink-0">
          <span class="hidden xl:inline text-xs text-[#6d6860]">
            不急著賣你，先陪你選對・<strong class="text-[#2b2b29] font-medium">永和中正店（{{ STORE_ADDRESS }}）</strong>
          </span>
        </div>
      </div>
    </div>

    <!-- Hero 主視覺：左文右影版型 -->
    <section class="bg-[#f4f2ed] border-b border-[#e6e2da]">
      <div class="w-full px-6 sm:px-12 lg:px-20 py-12 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-5 space-y-6">
          <span class="inline-block px-3.5 py-1 rounded-md bg-[#eef5f0] text-[#3f6a4d] text-xs font-medium tracking-[0.14em] border border-[#3f6a4d]/15">
            永吉床墊 40 年｜永和中正店
          </span>

          <h1 class="font-editorial text-4xl sm:text-5xl xl:text-[54px] font-bold text-[#2b2b29] leading-[1.2] tracking-tight">
            買床不用懂，<br />
            <span class="text-[#3f6a4d]">問闆娘就對</span>
          </h1>

          <p class="text-sm sm:text-base text-[#6d6860] leading-relaxed max-w-lg">
            說說現在睡得不習慣的地方，闆娘陪你縮小範圍，再到店慢慢比較。<br class="hidden sm:inline" />
            不急著賣你，先陪你選對。
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <a
              :href="LINE_URL"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#3f6a4d] hover:bg-[#2f533b] text-white text-sm font-medium transition-colors"
            >
              <MessageCircle class="w-4 h-4" />
              <span>LINE 問闆娘（h668899）</span>
            </a>
            <RouterLink
              to="/stores"
              class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-[#e6e2da] hover:border-[#3f6a4d] text-[#2b2b29] text-sm font-medium transition-colors"
            >
              門市位置與營業時間
            </RouterLink>
          </div>
        </div>

        <div class="lg:col-span-7">
          <div class="rounded-2xl overflow-hidden border border-[#e6e2da] bg-black shadow-xs aspect-video">
            <video
              autoplay
              muted
              loop
              playsinline
              controls
              preload="auto"
              :poster="assetUrl('/images/owner-hero.jpg')"
              class="w-full h-full object-contain"
            >
              <source :src="assetUrl('/videos/owner-story.mp4')" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </section>

    <!-- SEC 1：置中按鈕 + 四欄森綠手繪線條 Icon（哪一種最像你？） -->
    <section v-reveal class="bg-white py-16 sm:py-24">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <a
          href="#collection"
          class="inline-block px-10 py-3 rounded-full bg-[#3f6a4d] hover:bg-[#2f533b] text-white text-sm sm:text-base font-medium transition-colors"
        >
          看看門市 9 款床墊
        </a>

        <div class="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
          <div class="flex flex-col items-center space-y-3 sm:space-y-4">
            <svg class="w-16 h-16 sm:w-22 sm:h-22 text-[#5e8f6d]" viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <rect x="10" y="10" width="9" height="36" rx="1.5" />
              <path d="M10 17h4M10 24h3M10 31h4M10 38h3" />
              <path d="M25 14h6v28l-3 4-3-4V14z" />
              <path d="M25 20h6" />
              <path d="M38 18l4-8 4 8v28h-8V18z" />
              <path d="M38 24h8" />
            </svg>
            <div class="space-y-1">
              <h3 class="text-base sm:text-xl lg:text-[22px] font-bold text-[#2b2b29] leading-snug">01 軟硬拿不定</h3>
              <p class="text-xs sm:text-sm text-[#6d6860]">從現在的睡感聊起</p>
            </div>
          </div>

          <div class="flex flex-col items-center space-y-3 sm:space-y-4">
            <svg class="w-16 h-16 sm:w-22 sm:h-22 text-[#5e8f6d]" viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M28 8v9M24 13l4 4 4-4" />
              <path d="M12 22c10 4 22 4 32 0v18c-10 4-22 4-32 0V22z" />
              <text x="28" y="34" text-anchor="middle" fill="currentColor" stroke="none" font-size="8.5" font-weight="700">COUPLE</text>
            </svg>
            <div class="space-y-1">
              <h3 class="text-base sm:text-xl lg:text-[22px] font-bold text-[#2b2b29] leading-snug">02 兩人感受不同</h3>
              <p class="text-xs sm:text-sm text-[#6d6860]">找彼此都舒服的交集</p>
            </div>
          </div>

          <div class="flex flex-col items-center space-y-3 sm:space-y-4">
            <svg class="w-16 h-16 sm:w-22 sm:h-22 text-[#5e8f6d]" viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M11 16c11-2 23-2 34 0 2 8 2 16 0 24-11 2-23 2-34 0-2-8-2-16 0-24z" />
              <path d="M9 14l3 3M47 14l-3 3M9 42l3-3M47 42l-3-3" />
              <text x="28" y="29" text-anchor="middle" fill="currentColor" stroke="none" font-size="9.5" font-weight="700">CARE</text>
              <text x="28" y="37" text-anchor="middle" fill="currentColor" stroke="none" font-size="6.5" font-weight="700">FAMILY</text>
            </svg>
            <div class="space-y-1">
              <h3 class="text-base sm:text-xl lg:text-[22px] font-bold text-[#2b2b29] leading-snug">03 替長輩選床</h3>
              <p class="text-xs sm:text-sm text-[#6d6860]">先整理真正的使用需求</p>
            </div>
          </div>

          <div class="flex flex-col items-center space-y-3 sm:space-y-4">
            <svg class="w-16 h-16 sm:w-22 sm:h-22 text-[#5e8f6d]" viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M10 25L28 11l18 14v20H10V25z" />
              <rect x="17" y="29" width="22" height="11" rx="1.5" />
              <rect x="20" y="25" width="7" height="4" rx="1" />
              <rect x="29" y="25" width="7" height="4" rx="1" />
              <path d="M36 13h5l-4 5h5" />
            </svg>
            <div class="space-y-1">
              <h3 class="text-base sm:text-xl lg:text-[22px] font-bold text-[#2b2b29] leading-snug">04 直接到店試躺</h3>
              <p class="text-xs sm:text-sm text-[#6d6860]">先確認展示與時段</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SEC 2：認識闆娘與選床理念（已移除淡色英文浮水印與小熊插畫） -->
    <section id="story" class="scroll-mt-28 py-20 sm:py-28 bg-gradient-to-b from-white via-[#eef5f0] to-white">
      <div class="w-full px-4 sm:px-10 lg:px-16">
        <div class="text-center space-y-3 mb-12 sm:mb-16">
          <h2 class="font-editorial text-2xl sm:text-4xl font-bold text-[#3f6a4d] tracking-wider leading-snug">
            不是先背材質，是先把需求問對
          </h2>
          <p class="text-sm sm:text-base text-[#2b2b29]">
            說說現在睡得不習慣的地方，闆娘陪你縮小範圍，再到店慢慢比較。
          </p>
        </div>

        <div v-reveal class="bg-white rounded-2xl shadow-sm border border-[#e6e2da]/60 px-6 py-10 sm:px-16 sm:py-16 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-6">
            <img :src="assetUrl('/images/store-front.jpg')" alt="永吉床墊永和中正店實拍空間" class="w-full aspect-4/3 object-cover rounded-2xl" />
          </div>

          <div class="lg:col-span-6 space-y-6 text-sm sm:text-[15px] text-[#2b2b29] leading-[1.9] font-normal">
            <p>
              <strong>「先拿掉不適合的，再留下舒服的。」</strong><br />
              來永吉不用先背一堆材質或硬度名詞，只要把你現在睡得不習慣的地方說出來，我們陪你一步一步縮小範圍。
            </p>
            <p>
              永吉床墊 40 年，堅持 <strong>誠信、專業、服務</strong>。<br />
              每一張床墊皆以實品試躺體驗為主，不虛標、不誇大。
            </p>
            <p class="font-bold text-[#3f6a4d] text-base">「不急著賣你，先陪你選對。」</p>
            <p>
              材質會解釋、差異會陪你試；真正要留下的，是每天都願意躺回去的感受。<br class="hidden sm:inline" />
              營業時間 11:00～20:00，沒有固定公休，歡迎直接來永和中正店，也可以先透過 LINE（h668899）詢問。
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- SEC 3：選對床墊，真正開始放鬆 + 水平向右橫移熟睡影片 -->
    <section class="py-20 sm:py-28 bg-white">
      <div class="w-full px-4 sm:px-10 lg:px-16 text-center">
        <div class="space-y-3">
          <h2 class="font-editorial text-2xl sm:text-4xl font-bold text-[#3f6a4d] tracking-wider">選對床墊，真正開始放鬆</h2>
          <p class="text-sm sm:text-base text-[#2b2b29] max-w-3xl mx-auto leading-[1.9]">
            一天有三分之一的時間在床上度過，一張對的床墊，<br class="hidden sm:inline" />
            不只是支撐身體的地方，更是讓你下班回家好好放鬆的基地。
          </p>
        </div>

        <div class="mt-12 max-w-5xl mx-auto rounded-2xl overflow-hidden border border-[#e6e2da] bg-black shadow-sm aspect-video">
          <video
            autoplay
            muted
            loop
            playsinline
            controls
            preload="auto"
            class="w-full h-full object-contain"
          >
            <source :src="assetUrl('/videos/brand-intro.mp4')" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>

    <!-- SEC 4：門市實拍主力睡感介紹 -->
    <section id="springs" class="scroll-mt-28 py-20 sm:py-28 bg-white overflow-hidden border-t border-[#f4f2ed]">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <h2 class="font-editorial text-3xl sm:text-4xl font-bold text-[#3f6a4d] tracking-wider">不同睡感，親自躺過最準確</h2>
        <p class="text-base sm:text-lg font-medium text-[#2b2b29]">從新款山景、店裡最暢銷的布萊特，到門市 9 款真實展示床。</p>
        <p class="text-sm sm:text-base text-[#6d6860] max-w-3xl mx-auto leading-[1.9]">
          每個人身形與睡姿不同，到店裡直接躺過、比較材質與回彈手感，<br class="hidden sm:inline" />
          才是最安心不踩雷的選床方式。
        </p>
      </div>

      <div class="mt-12 w-full">
        <div ref="springsTrack" class="flex gap-5 overflow-x-auto no-scrollbar px-6 sm:px-12 lg:px-20 snap-x snap-mandatory">
          <div
            v-for="card in springCards"
            :key="card.num"
            :class="card.wide ? 'w-[320px] sm:w-[498px] xl:w-[686px]' : 'w-[240px] sm:w-[300px] xl:w-[386px]'"
            class="shrink-0 snap-start bg-[#f4f2ed] rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <div class="p-7 sm:p-9 space-y-2">
              <span class="text-xs font-bold text-[#3f6a4d]">{{ card.num }} {{ card.tag }}</span>
              <h3 class="text-xl sm:text-2xl font-bold text-[#2b2b29]">{{ card.title }}</h3>
              <p class="text-xs sm:text-sm text-[#6d6860] leading-relaxed">{{ card.desc }}</p>
            </div>
            <img :src="card.image" :alt="card.title" class="w-full h-56 sm:h-68 object-cover" />
          </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-5 flex justify-end gap-2">
          <button @click="scrollTrack(springsTrack, -1)" class="w-10 h-10 rounded-full bg-[#f4f2ed] hover:bg-[#e5e6e0] flex items-center justify-center cursor-pointer" aria-label="向左"><ChevronLeft class="w-5 h-5" /></button>
          <button @click="scrollTrack(springsTrack, 1)" class="w-10 h-10 rounded-full bg-[#f4f2ed] hover:bg-[#e5e6e0] flex items-center justify-center cursor-pointer" aria-label="向右"><ChevronRight class="w-5 h-5" /></button>
        </div>
      </div>
    </section>

    <!-- SEC 5：闆娘陪你選床三步驟 -->
    <section class="py-20 sm:py-28 bg-white overflow-hidden border-t border-[#f4f2ed]">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <h2 class="font-editorial text-3xl sm:text-4xl font-bold text-[#3f6a4d] tracking-wider">闆娘陪你選床三步驟</h2>
        <p class="text-base sm:text-lg font-medium text-[#2b2b29]">不必一次看三十張，先把感受說對最重要。</p>
        <p class="text-sm sm:text-base text-[#6d6860] max-w-3xl mx-auto leading-[1.9]">
          從現在這張床睡起來哪裡不舒服開始聊起，<br class="hidden sm:inline" />
          把複雜的規格變成你躺上去就能感受的差異。
        </p>
      </div>

      <div class="mt-12 w-full">
        <div ref="sensesTrack" class="flex gap-5 overflow-x-auto no-scrollbar px-6 sm:px-12 lg:px-20 snap-x snap-mandatory">
          <div
            v-for="card in sensesCards"
            :key="card.num"
            :class="card.wide ? 'w-[320px] sm:w-[498px] xl:w-[686px]' : 'w-[240px] sm:w-[300px] xl:w-[386px]'"
            class="shrink-0 snap-start bg-[#f4f2ed] rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <div class="p-7 sm:p-9 space-y-2">
              <span class="text-xs font-bold text-[#3f6a4d]">{{ card.num }} {{ card.tag }}</span>
              <h3 class="text-xl sm:text-2xl font-bold text-[#2b2b29]">{{ card.title }}</h3>
              <p class="text-xs sm:text-sm text-[#6d6860] leading-relaxed">{{ card.desc }}</p>
            </div>
            <img :src="card.image" :alt="card.title" class="w-full h-56 sm:h-68 object-cover" />
          </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-5 flex justify-end gap-2">
          <button @click="scrollTrack(sensesTrack, -1)" class="w-10 h-10 rounded-full bg-[#f4f2ed] hover:bg-[#e5e6e0] flex items-center justify-center cursor-pointer" aria-label="向左"><ChevronLeft class="w-5 h-5" /></button>
          <button @click="scrollTrack(sensesTrack, 1)" class="w-10 h-10 rounded-full bg-[#f4f2ed] hover:bg-[#e5e6e0] flex items-center justify-center cursor-pointer" aria-label="向右"><ChevronRight class="w-5 h-5" /></button>
        </div>
      </div>
    </section>

    <!-- SEC 6：店裡最暢銷「布萊特」專屬側邊加強封框 -->
    <section id="edge" v-reveal class="scroll-mt-28 py-20 sm:py-28 bg-white border-t border-[#f4f2ed]">
      <div class="w-full px-6 sm:px-12 lg:px-20">
        <div class="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <h2 class="font-editorial text-3xl sm:text-4xl font-bold text-[#3f6a4d] tracking-wider">布萊特・側邊加強封框</h2>
          <p class="text-base sm:text-lg font-medium text-[#2b2b29]">店裡最暢銷新款，硬式獨立筒＋記憶膠＋馬來西亞乳膠。</p>
          <p class="text-sm text-[#6d6860] leading-relaxed">
            只有「布萊特」（13,800）配備側邊加強封框結構，坐在床緣穿鞋或靠邊翻身都依然穩固踏實。
          </p>
        </div>

        <div class="mb-10 rounded-2xl overflow-hidden border border-[#e6e2da] bg-[#f4f2ed]">
          <img
            :src="assetUrl('/images/bed-bright-04.jpg')"
            alt="布萊特 側邊加強封框實拍"
            class="w-full max-h-[620px] object-cover"
          />
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-[#f4f2ed] rounded-2xl p-8 space-y-3">
            <span class="text-xs font-bold text-[#3f6a4d]">01</span>
            <h3 class="text-xl font-bold text-[#2b2b29]">硬式獨立筒</h3>
            <p class="text-sm text-[#6d6860] leading-relaxed">
              支撐紮實穩定，提供日常仰睡與側睡都好翻身的承托感。
            </p>
          </div>
          <div class="bg-[#f4f2ed] rounded-2xl p-8 space-y-3">
            <span class="text-xs font-bold text-[#3f6a4d]">02</span>
            <h3 class="text-xl font-bold text-[#2b2b29]">記憶膠＋馬來西亞乳膠</h3>
            <p class="text-sm text-[#6d6860] leading-relaxed">
              兼具記憶膠的貼合感與馬來西亞乳膠的彈性，躺起來更舒適服貼。
            </p>
          </div>
          <div class="bg-[#f4f2ed] rounded-2xl p-8 space-y-3">
            <span class="text-xs font-bold text-[#3f6a4d]">03</span>
            <h3 class="text-xl font-bold text-[#2b2b29]">側邊加強封框</h3>
            <p class="text-sm text-[#6d6860] leading-relaxed">
              布萊特專屬的側邊加強封框設計，坐在床緣穿鞋或起身更加穩定安心。
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- SEC 7：Experience 四張 40px 圓角白卡 -->
    <section v-reveal class="bg-[#f4f2ed] py-20 sm:py-28">
      <div class="w-full px-6 sm:px-12 lg:px-20">
        <div class="text-center mb-10">
          <h2 class="px-2 font-editorial text-2xl sm:text-4xl font-bold text-[#3f6a4d] tracking-wider leading-snug">
            到永和中正店，實際躺過再決定
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <a
            :href="LINE_URL"
            target="_blank"
            rel="noopener"
            class="flex items-center gap-x-4 gap-y-3 rounded-2xl bg-white p-7 md:flex-col md:px-6 md:py-9 md:text-center hover:shadow-md transition-shadow"
          >
            <div class="w-12 h-12 rounded-2xl bg-[#f4f2ed] text-[#3f6a4d] flex items-center justify-center shrink-0">
              <MessageCircle class="w-6 h-6" />
            </div>
            <div>
              <h3 class="text-base sm:text-lg font-bold text-[#2b2b29]">LINE 問闆娘縮小範圍</h3>
              <p class="text-xs sm:text-sm text-[#6d6860] mt-1">營業時間 11:00～20:00，歡迎直接來店，也可以先 LINE（h668899）詢問。</p>
            </div>
          </a>

          <RouterLink
            to="/stores"
            class="flex items-center gap-x-4 gap-y-3 rounded-2xl bg-white p-7 md:flex-col md:px-6 md:py-9 md:text-center hover:shadow-md transition-shadow"
          >
            <div class="w-12 h-12 rounded-2xl bg-[#f4f2ed] text-[#3f6a4d] flex items-center justify-center shrink-0">
              <MapPin class="w-6 h-6" />
            </div>
            <div>
              <h3 class="text-base sm:text-lg font-bold text-[#2b2b29]">永和中正店體驗</h3>
              <p class="text-xs sm:text-sm text-[#6d6860] mt-1">{{ STORE_ADDRESS }}（{{ STORE_PHONE_DISPLAY }}），歡迎來慢慢比較。</p>
            </div>
          </RouterLink>

          <RouterLink
            to="/about"
            class="flex items-center gap-x-4 gap-y-3 rounded-2xl bg-white p-7 md:flex-col md:px-6 md:py-9 md:text-center hover:shadow-md transition-shadow"
          >
            <div class="w-12 h-12 rounded-2xl bg-[#f4f2ed] text-[#3f6a4d] flex items-center justify-center shrink-0">
              <HeartHandshake class="w-6 h-6" />
            </div>
            <div>
              <h3 class="text-base sm:text-lg font-bold text-[#2b2b29]">誠信・專業・服務</h3>
              <p class="text-xs sm:text-sm text-[#6d6860] mt-1">不先背材質名詞，先把你的真實睡眠需求問對。</p>
            </div>
          </RouterLink>

          <div class="flex items-center gap-x-4 gap-y-3 rounded-2xl bg-white p-7 md:flex-col md:px-6 md:py-9 md:text-center">
            <div class="w-12 h-12 rounded-2xl bg-[#f4f2ed] text-[#3f6a4d] flex items-center justify-center shrink-0">
              <Tag class="w-6 h-6" />
            </div>
            <div>
              <h3 class="text-base sm:text-lg font-bold text-[#2b2b29]">門市與 LINE 報價</h3>
              <p class="text-xs sm:text-sm text-[#6d6860] mt-1">不同尺寸與床款條件請以門市及 LINE 當期報價為準。</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 規格與價錢快速選購區 (#pricing) -->
    <section id="pricing" v-reveal class="py-20 sm:py-28 bg-white">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center space-y-2 mb-12">
          <h2 class="font-editorial text-3xl sm:text-4xl font-bold text-[#3f6a4d] tracking-wider">門市實拍主力款・價格透明</h2>
          <p class="text-sm sm:text-base text-[#6d6860]">直接切換山景、布萊特、龍品看實拍與價格，其他尺寸歡迎 LINE 問闆娘</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#f4f2ed] rounded-2xl p-6 sm:p-10">
          <div class="md:col-span-6">
            <img :src="selectedFeatured.images[0]" :alt="selectedFeatured.name" class="w-full aspect-4/3 object-cover rounded-2xl bg-white" />
          </div>

          <div class="md:col-span-6 space-y-6">
            <div>
              <span v-if="selectedFeatured.badge" class="inline-block px-3 py-1 rounded-full bg-[#eef5f0] text-[#3f6a4d] text-xs font-bold mb-2">
                {{ selectedFeatured.badge }}
              </span>
              <h3 class="font-editorial text-2xl font-bold text-[#2b2b29]">{{ selectedFeatured.name }}</h3>
              <p class="text-xs sm:text-sm text-[#6d6860] mt-1">{{ selectedFeatured.subtitle }}</p>
            </div>

            <div class="grid grid-cols-3 gap-2.5">
              <button
                v-for="item in featuredModels"
                :key="item.id"
                @click="selectedFeatured = item"
                class="p-3 rounded-2xl border text-left transition-all cursor-pointer"
                :class="selectedFeatured.id === item.id ? 'bg-white border-[#3f6a4d] ring-2 ring-[#4a7c59]/30' : 'bg-white/60 border-transparent hover:bg-white'"
              >
                <div class="text-xs font-bold text-[#2b2b29]">{{ item.name }}</div>
                <div class="text-[11px] text-[#3f6a4d] font-bold mt-0.5">{{ formatNTD(item.price) }}</div>
              </button>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#e6e2da]">
              <div>
                <span class="text-xs text-[#6d6860] block">門市展示價格</span>
                <span class="text-xl sm:font-editorial text-2xl font-bold text-[#3f6a4d]">{{ formatNTD(selectedFeatured.price) }}</span>
              </div>

              <a
                :href="LINE_URL"
                target="_blank"
                rel="noopener"
                class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3f6a4d] hover:bg-[#2f533b] text-white text-sm font-bold transition-colors"
              >
                <MessageCircle class="w-4 h-4" />
                <span>LINE 詢問報價</span>
              </a>
            </div>

            <div class="flex flex-wrap gap-4 text-xs text-[#6d6860]">
              <span class="inline-flex items-center gap-1"><Check class="w-3.5 h-3.5 text-[#3f6a4d]" /> 永和中正店現場試躺</span>
              <span class="inline-flex items-center gap-1"><Check class="w-3.5 h-3.5 text-[#3f6a4d]" /> 闆娘一對一協助選床</span>
              <RouterLink :to="`/product/${selectedFeatured.slug}`" class="text-[#3f6a4d] hover:underline font-medium">
                查看 {{ selectedFeatured.name }} 介紹 ›
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SEC 8：Collection 門市 9 款展示床款 -->
    <section id="collection" class="scroll-mt-28 py-16 sm:py-24 bg-[#f4f2ed]">
      <div class="w-full px-6 sm:px-12 lg:px-20">
        <div class="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 class="px-2 font-editorial text-2xl sm:text-4xl font-bold text-[#3f6a4d] tracking-wider leading-snug">
            門市 9 款真實展示床款
          </h2>
          <p class="text-xs sm:text-sm text-[#6d6860]">
            營業時間 11:00～20:00，沒有固定公休，歡迎直接來店試躺比較，也可以先 LINE（h668899）詢問
          </p>
          <RouterLink to="/shop" class="inline-block px-6 py-2 rounded-full bg-[#3f6a4d] hover:bg-[#2f533b] text-white text-xs font-bold transition-colors">
            瀏覽全部 9 款床墊
          </RouterLink>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="item in shortlistProducts"
            :key="item.id"
            class="group bg-white rounded-2xl overflow-hidden border border-[#e6e2da] hover:shadow-lg transition-all flex flex-col justify-between"
          >
            <RouterLink :to="`/product/${item.slug}`" class="block">
              <div class="aspect-4/3 overflow-hidden bg-[#f4f2ed]">
                <img :src="item.images[0]" :alt="item.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div class="p-6 pb-3 space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-bold text-[#3f6a4d]">{{ item.badge || item.firmness }}</span>
                  <span class="text-sm font-bold text-[#3f6a4d]">{{ formatNTD(item.price) }}</span>
                </div>
                <h3 class="text-lg font-bold text-[#2b2b29] group-hover:text-[#3f6a4d] transition-colors">{{ item.name }}</h3>
                <p class="text-xs text-[#6d6860] line-clamp-2">{{ item.subtitle }}</p>
              </div>
            </RouterLink>
            <div class="px-6 pb-6 pt-2 flex items-center gap-2">
              <a
                :href="LINE_URL"
                target="_blank"
                rel="noopener"
                class="px-4 py-2 rounded-full border border-[#d1d5db] hover:border-[#3f6a4d] text-xs font-bold text-[#2b2b29] hover:text-[#3f6a4d] transition-colors"
              >
                LINE 問這張床
              </a>
              <RouterLink
                :to="`/product/${item.slug}`"
                class="px-4 py-2 rounded-full bg-[#f4f2ed] hover:bg-[#eef5f0] text-xs font-medium text-[#6d6860] hover:text-[#3f6a4d] transition-colors"
              >
                看介紹
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SEC 9：FAQ 還沒到店前，你可能會先問 -->
    <section id="faq" class="scroll-mt-28 py-20 sm:py-28 bg-white">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-8">
          <h2 class="font-editorial text-3xl sm:text-4xl font-bold text-[#3f6a4d] tracking-wider">還沒到店前，你可能會先問</h2>
        </div>

        <div class="flex flex-wrap justify-center gap-2 mb-10">
          <button
            v-for="tab in faqTabs"
            :key="tab"
            @click="activeFaqTab = tab"
            class="px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            :class="activeFaqTab === tab ? 'bg-[#3f6a4d] text-white' : 'bg-[#f4f2ed] text-[#6d6860] hover:text-[#2b2b29]'"
          >
            {{ tab }}
          </button>
        </div>

        <div class="space-y-6">
          <div
            v-for="item in faqMap[activeFaqTab]"
            :key="item.q"
            class="bg-[#f4f2ed] rounded-[24px] p-6 sm:p-7 space-y-2.5"
          >
            <h3 class="text-sm sm:text-base font-bold text-[#2b2b29]">{{ item.q }}</h3>
            <p class="text-xs sm:text-sm text-[#6d6860] leading-relaxed whitespace-pre-line">{{ item.a }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 不用先做功課，問闆娘就好 -->
    <section class="py-16 sm:py-20 bg-[#eef5f0]">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
        <h2 class="font-editorial text-2xl sm:text-4xl font-bold text-[#2b2b29]">不用先做功課，問闆娘就好</h2>
        <p class="text-sm sm:text-base text-[#6d6860] leading-relaxed">
          從「現在這張床睡起來……」開始就可以。<br class="hidden sm:inline" />
          說說你在意的睡感，闆娘幫你縮小範圍再預約到店試躺。
        </p>
        <div class="flex flex-wrap justify-center gap-3 pt-2">
          <a
            :href="LINE_URL"
            target="_blank"
            rel="noopener"
            class="px-8 py-3 rounded-full bg-[#3f6a4d] hover:bg-[#2f533b] text-white text-sm font-bold transition-colors"
          >
            LINE 問闆娘（h668899）
          </a>
          <RouterLink
            to="/stores"
            class="px-8 py-3 rounded-full bg-white border border-[#d1d5db] hover:border-[#3f6a4d] text-[#2b2b29] text-sm font-bold transition-colors"
          >
            查看永和中正店位置
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 右下角森綠圓形浮動諮詢氣泡 -->
    <div class="fixed bottom-5 right-5 z-40">
      <div v-if="chatOpen" class="mb-3 w-72 bg-white rounded-2xl shadow-2xl border border-[#e6e2da] p-4 space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-[#2b2b29]">LINE 問闆娘｜ID：h668899</span>
          <button @click="chatOpen = false" class="text-[#6d6860] hover:text-[#2b2b29] cursor-pointer"><X class="w-4 h-4" /></button>
        </div>
        <p class="text-xs text-[#6d6860] leading-relaxed">
          從現在這張床睡起來哪裡不習慣開始就可以！闆娘幫你先縮小範圍，再預約到永和中正店（{{ STORE_ADDRESS }}）慢慢躺。
        </p>
        <div class="flex gap-2">
          <a
            :href="LINE_URL"
            target="_blank"
            rel="noopener"
            class="flex-1 text-center py-1.5 rounded-full bg-[#3f6a4d] text-white text-xs font-medium"
          >
            LINE 問闆娘
          </a>
          <RouterLink to="/stores" @click="chatOpen = false" class="flex-1 text-center py-1.5 rounded-full bg-[#f4f2ed] hover:bg-[#e5e6e0] text-xs font-medium text-[#2b2b29]">
            門市導覽
          </RouterLink>
        </div>
      </div>

      <button
        @click="chatOpen = !chatOpen"
        class="w-12 h-12 rounded-full bg-[#3f6a4d] hover:bg-[#2f533b] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 cursor-pointer ml-auto"
        aria-label="LINE 問闆娘"
      >
        <MessageCircle class="w-6 h-6" />
      </button>
    </div>
  </div>
</template>
