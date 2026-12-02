<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Phone, Menu, X, ChevronDown, Store, MessageCircle } from 'lucide-vue-next'
import { LINE_URL, STORE_PHONE_TEL, assetUrl } from '../data/products'

const route = useRoute()
const mobileMenuOpen = ref(false)
const activeDropdown = ref(null)

// 展示床款清單（實拍主力床款）
const navDropdowns = [
  {
    id: 'mattress',
    label: '主力床墊',
    items: [
      { name: '山景（新款實拍）', to: '/product/shan-jing', image: assetUrl('/images/bed-shanjing-01.jpg') },
      { name: '布萊特（店裡最暢銷）', to: '/product/bright', image: assetUrl('/images/bed-bright-01.jpg') },
      { name: '龍品（門市實拍）', to: '/product/long-pin', image: assetUrl('/images/bed-longpin-01.jpg') },
    ],
  },
]

const currentMenu = computed(() =>
  navDropdowns.find((m) => m.id === activeDropdown.value) || null
)

function closeMenus() {
  mobileMenuOpen.value = false
  activeDropdown.value = null
}

function handleKeydown(e) {
  if (e.key === 'Escape') {
    activeDropdown.value = null
    mobileMenuOpen.value = false
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <!-- 固定頂部 56px 純白導覽列，Y 字永吉標誌＋拿掉購物車與搜尋 -->
  <header
    class="fixed left-0 right-0 top-0 z-50 bg-[#fcfbf8] text-[#2b2b29] font-light tracking-wide"
    @mouseleave="activeDropdown = null"
  >
    <div class="h-14 border-b border-[#e6e2da] relative z-50 bg-white">
      <div class="w-full px-4 sm:px-8 lg:px-12 h-full flex items-center justify-between gap-4">
        <!-- 左側：永吉 Y 字森綠標誌 + 永吉床墊 -->
        <RouterLink
          to="/"
          @click="closeMenus"
          class="flex items-center gap-2.5 shrink-0"
        >
          <span class="w-7 h-7 rounded-lg bg-[#3f6a4d] text-white font-bold text-sm flex items-center justify-center">
            Y
          </span>
          <span class="text-base font-bold tracking-wider text-[#2b2b29]">永吉床墊</span>
        </RouterLink>

        <!-- 中間：導覽項目 -->
        <nav class="hidden lg:flex items-center gap-6 xl:gap-7 text-[13px] font-normal text-[#2b2b29]">
          <RouterLink
            to="/shop"
            @click="closeMenus"
            @mouseenter="activeDropdown = null"
            class="inline-flex items-center gap-1 text-[#3f6a4d] hover:text-[#3a6346] font-medium transition-colors"
          >
            <Store class="w-3.5 h-3.5" />
            <span>展示床款</span>
          </RouterLink>

          <div
            v-for="menu in navDropdowns"
            :key="menu.id"
            class="py-4"
            @mouseenter="activeDropdown = menu.id"
          >
            <button
              type="button"
              class="inline-flex items-center gap-0.5 hover:text-[#3f6a4d] transition-colors cursor-pointer"
              :class="{ 'text-[#3f6a4d] font-medium': activeDropdown === menu.id }"
            >
              <span>{{ menu.label }}</span>
              <ChevronDown
                class="w-3.5 h-3.5 text-[#6d6860] transition-transform"
                :class="{ 'rotate-180': activeDropdown === menu.id }"
              />
            </button>
          </div>

          <RouterLink
            to="/about"
            @click="closeMenus"
            @mouseenter="activeDropdown = null"
            class="hover:text-[#3f6a4d] transition-colors"
            :class="{ 'text-[#3f6a4d] font-medium': route.path === '/about' }"
          >
            認識闆娘
          </RouterLink>
          <RouterLink
            to="/stores"
            @click="closeMenus"
            @mouseenter="activeDropdown = null"
            class="hover:text-[#3f6a4d] transition-colors"
            :class="{ 'text-[#3f6a4d] font-medium': route.path === '/stores' }"
          >
            永和中正店
          </RouterLink>
        </nav>

        <!-- 最右側：電話撥號 + 「LINE 問闆娘」按鈕（已移除購物車與搜尋圖示） -->
        <div class="flex items-center gap-3 shrink-0">
          <a
            :href="STORE_PHONE_TEL"
            class="p-1.5 text-[#2b2b29] hover:text-[#3f6a4d] transition-colors"
            title="撥打永和中正店 02-8941-4197"
            aria-label="電話聯絡"
          >
            <Phone class="w-[18px] h-[18px]" stroke-width="1.6" />
          </a>

          <a
            :href="LINE_URL"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#3f6a4d] hover:bg-[#2f533b] text-white text-xs font-bold transition-colors"
          >
            <MessageCircle class="w-3.5 h-3.5" />
            <span>LINE 問闆娘</span>
          </a>

          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="lg:hidden p-1 text-[#2b2b29] cursor-pointer"
            aria-label="切換選單"
          >
            <X v-if="mobileMenuOpen" class="w-5 h-5" />
            <Menu v-else class="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>

    <!-- 全寬圖片卡片式 Mega Menu -->
    <transition name="fade">
      <div
        v-if="currentMenu"
        class="hidden lg:block fixed left-0 right-0 top-14 z-40"
      >
        <div class="bg-white border-b border-[#e6e2da] shadow-md py-7">
          <div class="max-w-[1200px] mx-auto px-6 flex items-start gap-6 overflow-x-auto no-scrollbar">
            <RouterLink
              v-for="item in currentMenu.items"
              :key="item.to"
              :to="item.to"
              @click="closeMenus"
              class="group w-36 shrink-0 space-y-2.5"
            >
              <div class="w-36 h-32 rounded-xl overflow-hidden bg-[#f4f2ed] border border-[#e6e2da]">
                <img
                  :src="item.image"
                  :alt="item.name"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div class="text-xs text-[#6d6860] group-hover:text-[#3f6a4d] transition-colors">
                {{ item.name }}
              </div>
            </RouterLink>
          </div>
        </div>
        <div
          @mouseenter="activeDropdown = null"
          class="h-screen w-full bg-white/60 backdrop-blur-md"
        ></div>
      </div>
    </transition>

    <!-- 手機版展開選單 -->
    <transition name="fade">
      <div v-if="mobileMenuOpen" class="lg:hidden bg-white border-b border-[#e6e2da] px-4 py-4 space-y-2 shadow-lg">
        <RouterLink to="/shop" @click="closeMenus" class="block px-3 py-2 rounded-lg hover:bg-[#f4f2ed] text-sm text-[#3f6a4d] font-medium">
          全部展示床款（9 款）
        </RouterLink>
        <RouterLink to="/product/shan-jing" @click="closeMenus" class="block px-3 py-2 rounded-lg hover:bg-[#f4f2ed] text-sm">
          山景（NT$ 28,800）
        </RouterLink>
        <RouterLink to="/product/bright" @click="closeMenus" class="block px-3 py-2 rounded-lg hover:bg-[#f4f2ed] text-sm">
          布萊特（NT$ 13,800）
        </RouterLink>
        <RouterLink to="/product/long-pin" @click="closeMenus" class="block px-3 py-2 rounded-lg hover:bg-[#f4f2ed] text-sm">
          龍品（NT$ 14,800）
        </RouterLink>
        <RouterLink to="/about" @click="closeMenus" class="block px-3 py-2 rounded-lg hover:bg-[#f4f2ed] text-sm">
          認識闆娘
        </RouterLink>
        <RouterLink to="/stores" @click="closeMenus" class="block px-3 py-2 rounded-lg hover:bg-[#f4f2ed] text-sm">
          永和中正店
        </RouterLink>
      </div>
    </transition>
  </header>
  <div class="h-14"></div>
</template>
