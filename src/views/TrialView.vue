<script setup>
import { RouterLink } from 'vue-router'
import { MessageCircle, ShieldCheck, HeartHandshake, ArrowRight } from 'lucide-vue-next'
import { LINE_URL, assetUrl } from '../data/products'
</script>

<template>
  <div class="w-full px-6 sm:px-12 lg:px-20 py-14 sm:py-20 bg-[#fcfbf8] space-y-16">
    <!-- 標頭 -->
    <section class="text-center space-y-4 max-w-3xl mx-auto">
      <span class="inline-block px-4 py-1 rounded-full bg-[#eef5f0] text-[#3f6a4d] text-xs font-medium tracking-[0.18em]">
        關於永吉床墊
      </span>
      <h1 class="font-editorial text-3xl sm:text-5xl font-bold text-[#2b2b29] leading-tight">
        先拿掉不適合的，再留下舒服的
      </h1>
      <p class="text-sm sm:text-base text-[#6d6860] leading-relaxed">
        永吉床墊 40 年，以「誠信、專業、服務」為核心價值。我們不急著推銷，而是陪你從現在睡得不習慣的地方聊起，縮小範圍再到店慢慢比較；材質會解釋、差異會陪你試，真正要留下的，是每天都願意躺回去的感受。
      </p>
    </section>

    <!-- 認識闆娘實拍介紹影片 -->
    <section class="max-w-5xl mx-auto">
      <div class="rounded-2xl overflow-hidden border border-[#e6e2da] bg-black shadow-xs">
        <video
          autoplay
          muted
          loop
          playsinline
          controls
          preload="auto"
          class="w-full aspect-video object-contain"
        >
          <source :src="assetUrl('/videos/owner-story.mp4')" type="video/mp4" />
        </video>
      </div>
    </section>

    <!-- 三大核心原則 -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
      <div class="bg-[#f4f2ed] p-8 rounded-2xl border border-[#e6e2da]/80 space-y-3">
        <div class="w-12 h-12 rounded-2xl bg-white text-[#3f6a4d] flex items-center justify-center">
          <MessageCircle class="w-6 h-6" />
        </div>
        <h3 class="text-lg font-bold text-[#2b2b29]">先聊感受，不用先背材質</h3>
        <p class="text-sm text-[#6d6860] leading-relaxed">
          不必先懂複雜的硬度或材質名詞，只要說出現在睡起來哪裡不習慣，闆娘陪你整理比較方向。
        </p>
      </div>

      <div class="bg-[#f4f2ed] p-8 rounded-2xl space-y-3">
        <div class="w-12 h-12 rounded-2xl bg-white text-[#3f6a4d] flex items-center justify-center">
          <ShieldCheck class="w-6 h-6" />
        </div>
        <h3 class="text-lg font-bold text-[#2b2b29]">誠信・價格透明報價</h3>
        <p class="text-sm text-[#6d6860] leading-relaxed">
          我們堅持真材實料，不虛標、不誇大，不同尺寸與床款以門市及 LINE 實際報價為準。
        </p>
      </div>

      <div class="bg-[#f4f2ed] p-8 rounded-2xl space-y-3">
        <div class="w-12 h-12 rounded-2xl bg-white text-[#3f6a4d] flex items-center justify-center">
          <HeartHandshake class="w-6 h-6" />
        </div>
        <h3 class="text-lg font-bold text-[#2b2b29]">不急著賣你，先陪你選對</h3>
        <p class="text-sm text-[#6d6860] leading-relaxed">
          營業時間 11:00～20:00，沒有固定公休，歡迎直接來店，也可以先 LINE（h668899）詢問展示床款後再到永和中正店慢慢比較。
        </p>
      </div>
    </section>

    <!-- 底部 CTA -->
    <div class="text-center pt-4 flex flex-wrap justify-center gap-3">
      <a
        :href="LINE_URL"
        target="_blank"
        rel="noopener"
        class="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#3f6a4d] hover:bg-[#2f533b] text-white text-sm font-bold transition-colors"
      >
        <span>LINE 問闆娘（h668899）</span>
        <ArrowRight class="w-4 h-4" />
      </a>
      <RouterLink
        to="/stores"
        class="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#f4f2ed] hover:bg-[#e5e6e0] text-[#2b2b29] text-sm font-bold transition-colors"
      >
        <span>前往永和中正店試躺</span>
      </RouterLink>
    </div>
  </div>
</template>
