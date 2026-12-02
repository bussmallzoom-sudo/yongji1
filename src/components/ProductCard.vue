<script setup>
import { RouterLink } from 'vue-router'
import { MessageCircle } from 'lucide-vue-next'
import { LINE_URL, formatNTD } from '../data/products'

defineProps({
  product: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="group bg-white rounded-2xl border border-[#e6e2da] overflow-hidden flex flex-col hover:shadow-md hover:border-[#3f6a4d]/40 transition-all duration-300">
    <!-- 商品圖片區 -->
    <RouterLink :to="`/product/${product.slug}`" class="relative aspect-4/3 overflow-hidden bg-[#f4f2ed] block">
      <img
        :src="product.images[0]"
        :alt="product.name"
        class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
      />
      <span
        v-if="product.badge"
        class="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-xs text-[#3f6a4d] text-[11px] font-bold border border-[#e6e2da]/80"
      >
        {{ product.badge }}
      </span>
    </RouterLink>

    <!-- 商品資訊區 -->
    <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
      <div>
        <div class="text-xs text-[#6d6860] mb-1">
          <span>{{ product.firmness }}</span>
        </div>

        <RouterLink :to="`/product/${product.slug}`" class="block">
          <h3 class="font-editorial text-lg font-bold text-[#2b2b29] group-hover:text-[#3f6a4d] transition-colors">
            {{ product.name }}
          </h3>
        </RouterLink>
        <p class="text-xs text-[#6d6860] mt-1 line-clamp-2 leading-relaxed">
          {{ product.subtitle }}
        </p>
      </div>

      <div class="pt-3 border-t border-[#f4f2ed] flex flex-wrap items-center justify-between gap-2">
        <span class="text-sm font-bold text-[#3f6a4d] tracking-wide">{{ formatNTD(product.price) }}</span>

        <div class="flex items-center gap-2">
          <a
            :href="LINE_URL"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#3f6a4d] hover:bg-[#2f533b] text-white text-xs font-medium transition-colors"
          >
            <MessageCircle class="w-3.5 h-3.5" />
            <span>LINE 詢問</span>
          </a>
          <RouterLink
            :to="`/product/${product.slug}`"
            class="px-3.5 py-1.5 rounded-lg bg-[#f4f2ed] hover:bg-[#e8e5dd] text-[#2b2b29] text-xs font-medium transition-colors"
          >
            看介紹
          </RouterLink>
        </div>
      </div>
    </div>
  </article>
</template>
