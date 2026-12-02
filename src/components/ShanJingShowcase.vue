<script setup>
import { MapPin, Clock, Phone, MessageCircle, Check, Sparkles } from 'lucide-vue-next'
import {
  LINE_URL,
  STORE_ADDRESS,
  STORE_HOURS,
  STORE_MAP_URL,
  STORE_PHONE_DISPLAY,
  STORE_PHONE_TEL,
  assetUrl,
} from '../data/products'

// 山景專屬三大核心特色（僅呈現闆娘確認過之規格：硬式獨立筒、日本進口記憶膠＋比利時乳膠、調溫面布）
const featureBlocks = [
  {
    num: '01',
    tag: '調溫面布',
    title: '表面清爽・DYNATEMP® 調溫面布',
    desc: '表層採用調溫面布，搭配細緻針織車花與透氣側邊設計，讓夜晚躺上去的接觸體感保持乾爽舒適。',
    image: assetUrl('/images/bed-shanjing-02.jpg'),
    badge: '門市實拍',
    reverse: false,
  },
  {
    num: '02',
    tag: '雙重舒適層',
    title: '日本進口記憶膠 ＋ 比利時乳膠',
    desc: '將日本進口記憶膠的溫柔服貼，結合比利時乳膠的 Q 彈回彈力，既能貼合身體曲線，翻身時也依然輕鬆不費力。',
    image: assetUrl('/images/store-materials.jpg'),
    badge: '門市材質實拍',
    reverse: true,
  },
  {
    num: '03',
    tag: '穩定承托',
    title: '硬式獨立筒・紮實穩定不軟塌',
    desc: '核心採用硬式獨立筒結構，提供穩健紮實的支撐表現，適合喜歡有一定承托感、又不失表層舒適包覆的使用者。',
    image: assetUrl('/images/bed-shanjing-03.jpg'),
    badge: '門市實拍',
    reverse: false,
  },
]

const fitList = [
  '喜歡紮實支撐感，但不希望床面過於死硬、想要表面帶點服貼彈性的人',
  '重視床墊表布觸感與透氣性，希望睡起來清爽不悶熱的人',
  '想實際躺過「記憶膠＋乳膠＋硬式獨立筒」搭配感受再做決定的人',
]
</script>

<template>
  <!-- 山景專屬質感銷售長頁（接在基本產品頁下方） -->
  <div class="mt-20 pt-16 border-t border-[#e6e2da] space-y-20">
    <!-- 1. 情境大圖與理念開場 -->
    <section class="space-y-8">
      <div class="text-center max-w-2xl mx-auto space-y-3">
        <span class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-md bg-[#eef5f0] text-[#3f6a4d] text-xs font-medium tracking-[0.12em]">
          <Sparkles class="w-3.5 h-3.5" />
          <span>門市新款・山景深度介紹</span>
        </span>
        <h2 class="font-editorial text-2xl sm:text-4xl font-bold text-[#2b2b29] leading-snug">
          硬式支撐遇見雙重舒壓層，<br class="hidden sm:inline" />
          把「山景」放進每天的休息日常
        </h2>
        <p class="text-sm sm:text-base text-[#6d6860] leading-relaxed">
          硬式獨立筒打底，上層結合日本進口記憶膠與比利時乳膠，再覆以調溫面布。歡迎直接來永和中正店躺過再決定。
        </p>
      </div>

      <!-- 居家臥室情境圖（保留原床花紋與布標，清楚標註「情境示意」） -->
      <div class="relative rounded-2xl overflow-hidden border border-[#e6e2da] bg-[#f4f2ed]">
        <img
          :src="assetUrl('/images/shanjing-scene.jpg')"
          alt="山景床墊居家臥室情境示意（保留原床DYNATEMP調溫面布花紋）"
          class="w-full max-h-[620px] object-cover"
        />
        <span class="absolute top-4 right-4 px-3 py-1 rounded-md bg-[#2b2b29]/75 backdrop-blur-xs text-white text-xs font-medium tracking-wide">
          情境示意（床墊本體保留門市實拍花紋與布標）
        </span>
      </div>
    </section>

    <!-- 2. 三大核心配置圖文交錯展示 -->
    <section class="space-y-10">
      <div class="text-center max-w-xl mx-auto space-y-2">
        <span class="text-xs font-medium tracking-[0.2em] text-[#3f6a4d]">床款結構細節</span>
        <h3 class="font-editorial text-2xl sm:text-3xl font-bold text-[#2b2b29]">看得到的實拍細節與層次</h3>
      </div>

      <div class="space-y-8">
        <div
          v-for="block in featureBlocks"
          :key="block.num"
          class="bg-[#f4f2ed]/70 rounded-2xl border border-[#e6e2da] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center"
        >
          <div
            class="lg:col-span-6 relative aspect-4/3 bg-[#f4f2ed]"
            :class="{ 'lg:order-2': block.reverse }"
          >
            <img :src="block.image" :alt="block.title" class="w-full h-full object-cover" />
            <span class="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-md bg-white/95 text-[#3f6a4d] text-[11px] font-bold border border-[#e6e2da]/80">
              {{ block.badge }}
            </span>
          </div>

          <div
            class="lg:col-span-6 p-8 sm:p-12 space-y-4"
            :class="{ 'lg:order-1': block.reverse }"
          >
            <div class="inline-flex items-center gap-2 text-xs font-medium text-[#3f6a4d]">
              <span class="px-2 py-0.5 rounded-md bg-[#eef5f0] font-bold">{{ block.num }}</span>
              <span>{{ block.tag }}</span>
            </div>
            <h4 class="font-editorial text-xl sm:text-2xl font-bold text-[#2b2b29]">{{ block.title }}</h4>
            <p class="text-sm sm:text-base text-[#6d6860] leading-relaxed">{{ block.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. 誰適合來店試躺「山景」 -->
    <section class="bg-[#f4f2ed] rounded-2xl p-8 sm:p-12 border border-[#e6e2da]">
      <div class="max-w-3xl mx-auto space-y-6">
        <div class="space-y-2 text-center">
          <span class="text-xs font-medium tracking-[0.2em] text-[#3f6a4d]">適合這樣的你</span>
          <h3 class="font-editorial text-2xl sm:text-3xl font-bold text-[#2b2b29]">這幾種需求，很適合來試躺山景</h3>
        </div>

        <div class="space-y-3">
          <div
            v-for="(item, idx) in fitList"
            :key="idx"
            class="flex items-start gap-3 bg-white rounded-xl p-4 sm:p-5 border border-[#e6e2da]"
          >
            <span class="w-5 h-5 rounded-full bg-[#3f6a4d] text-white flex items-center justify-center shrink-0 mt-0.5">
              <Check class="w-3 h-3" />
            </span>
            <span class="text-sm sm:text-base text-[#2b2b29] font-medium leading-relaxed">{{ item }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. 價格、LINE 問闆娘與來店試躺資訊卡 -->
    <section class="bg-[#2b2b29] text-white rounded-2xl p-8 sm:p-12 overflow-hidden">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-7 space-y-5">
          <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#4a7c59] text-white text-xs font-bold">
            新款・山景
          </div>

          <div class="space-y-1">
            <div class="text-sm text-white/70">門市參考價格</div>
            <div class="text-3xl sm:text-4xl font-black text-white">NT$ 28,800</div>
            <p class="text-xs text-white/65 pt-1">
              ※ 詳細尺寸規格與對應價格，歡迎直接透過 LINE（h668899）詢問闆娘或到店確認。
            </p>
          </div>

          <div class="space-y-2.5 pt-2 text-sm text-white/85">
            <div class="flex items-start gap-2.5">
              <MapPin class="w-4 h-4 text-[#8bc49c] shrink-0 mt-1" />
              <span>永吉床墊｜永和中正店（{{ STORE_ADDRESS }}）</span>
            </div>
            <div class="flex items-start gap-2.5">
              <Clock class="w-4 h-4 text-[#8bc49c] shrink-0 mt-1" />
              <span>{{ STORE_HOURS }}</span>
            </div>
            <div class="flex items-center gap-2.5">
              <Phone class="w-4 h-4 text-[#8bc49c] shrink-0" />
              <a :href="STORE_PHONE_TEL" class="hover:text-[#8bc49c] font-bold">{{ STORE_PHONE_DISPLAY }}</a>
            </div>
          </div>
        </div>

        <div class="lg:col-span-5 flex flex-col gap-3">
          <a
            :href="LINE_URL"
            target="_blank"
            rel="noopener"
            class="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#4a7c59] hover:bg-[#5c946d] text-white text-base font-bold transition-colors shadow-lg"
          >
            <MessageCircle class="w-5 h-5" />
            <span>LINE 問闆娘（h668899）</span>
          </a>
          <a
            :href="STORE_MAP_URL"
            target="_blank"
            rel="noopener"
            class="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-bold transition-colors border border-white/20"
          >
            <MapPin class="w-4 h-4" />
            <span>開啟 Google 地圖來店試躺</span>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
