<script setup>
import { PRODUCTS } from '../data/products'
import ProductCard from '../components/ProductCard.vue'
</script>

<template>
  <div class="w-full px-6 sm:px-12 lg:px-20 py-12 bg-[#fcfbf8]">
    <div class="bg-[#f4f2ed] rounded-2xl p-8 sm:p-10 mb-10 border border-[#e6e2da]">
      <span class="text-xs font-medium tracking-[0.2em] text-[#3f6a4d]">永吉床墊 40 年</span>
      <h1 class="font-editorial text-3xl sm:text-4xl font-bold text-[#2b2b29] mt-2">門市 9 款展示床款</h1>
      <p class="text-sm text-[#6d6860] mt-2 leading-relaxed">
        營業時間 11:00～20:00，沒有固定公休，歡迎直接來永和中正店試躺比較，也可以先透過 LINE（h668899）詢問闆娘。
      </p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <ProductCard v-for="product in PRODUCTS" :key="product.id" :product="product" />
    </div>
  </div>
</template>
