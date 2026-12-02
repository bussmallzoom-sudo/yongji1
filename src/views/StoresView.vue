<script setup>
import { MapPin, Clock, Phone, MessageCircle } from 'lucide-vue-next'
import { LINE_URL, STORE_MAP_URL, STORE_PHONE_TEL, STORES } from '../data/products'
</script>

<template>
  <div class="w-full px-6 sm:px-12 lg:px-20 py-12 bg-[#fcfbf8]">
    <!-- 標頭 -->
    <div class="bg-[#f4f2ed] rounded-2xl p-8 sm:p-10 mb-10 border border-[#e6e2da]">
      <span class="text-xs font-medium tracking-[0.2em] text-[#3f6a4d]">永和中正店實景</span>
      <h1 class="font-editorial text-3xl sm:text-4xl font-bold text-[#2b2b29] mt-2">聯絡我們・永和中正店</h1>
      <p class="text-sm text-[#6d6860] mt-2 leading-relaxed">
        床墊沒有絕對的好壞，只有適不適合！營業時間 11:00～20:00，沒有固定公休，歡迎直接來店試躺，也可以先透過電話或 LINE（h668899）詢問闆娘。
      </p>
    </div>

    <!-- 門市卡片（永和中正店） -->
    <div class="max-w-4xl mx-auto">
      <article
        v-for="store in STORES"
        :key="store.id"
        class="bg-white rounded-2xl border border-[#e6e2da] overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-xs"
      >
        <div class="md:col-span-6 bg-[#f4f2ed] relative min-h-[260px]">
          <img :src="store.image" :alt="store.name" class="w-full h-full object-cover" />
          <span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-[#3f6a4d] text-xs font-bold">
            {{ store.region }}
          </span>
        </div>

        <div class="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div class="space-y-4">
            <h2 class="text-2xl font-bold text-[#2b2b29]">{{ store.name }}</h2>

            <div class="space-y-2.5 text-sm text-[#6d6860]">
              <div class="flex items-start gap-2">
                <MapPin class="w-4 h-4 text-[#3f6a4d] shrink-0 mt-0.5" />
                <span>{{ store.address }}</span>
              </div>
              <div class="flex items-start gap-2">
                <Clock class="w-4 h-4 text-[#3f6a4d] shrink-0 mt-0.5" />
                <span>{{ store.hours }}</span>
              </div>
              <div class="flex items-center gap-2">
                <Phone class="w-4 h-4 text-[#3f6a4d] shrink-0" />
                <a :href="STORE_PHONE_TEL" class="text-[#2b2b29] font-bold hover:text-[#3f6a4d]">{{ store.phone }}</a>
              </div>
            </div>

            <div class="flex flex-wrap gap-1.5 pt-2">
              <span
                v-for="feat in store.features"
                :key="feat"
                class="px-3 py-1 rounded-full bg-[#eef5f0] text-[#3f6a4d] text-xs font-medium"
              >
                {{ feat }}
              </span>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-2.5">
            <a
              :href="LINE_URL"
              target="_blank"
              rel="noopener"
              class="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#3f6a4d] hover:bg-[#2f533b] text-white text-sm font-medium transition-colors whitespace-nowrap"
            >
              <MessageCircle class="w-4 h-4 shrink-0" />
              <span>LINE 詢問（h668899）</span>
            </a>
            <a
              :href="STORE_MAP_URL"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center justify-center py-3 px-5 rounded-xl bg-[#f4f2ed] hover:bg-[#e8e5dd] border border-[#e6e2da] text-[#2b2b29] text-sm font-medium transition-colors whitespace-nowrap"
            >
              Google 地圖
            </a>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>
