<script setup lang="ts">
import { onMounted } from 'vue'
import icVue from '@/assets/imgs/ic-vue.svg'
import icType from '@/assets/imgs/ic-typescript.svg'
import icMongo from '@/assets/imgs/ic-mongodb.svg'
import icJs from '@/assets/imgs/ic-js.svg'
import icTailwind from '@/assets/imgs/ic-tailwind.svg'
import icNode from '@/assets/imgs/ic-nodejs.svg'
import icHtml from '@/assets/imgs/ic-html.svg'
import icCss from '@/assets/imgs/ic-css.svg'

import ic1 from '@/assets/imgs/ic-1.svg'
import ic2 from '@/assets/imgs/ic-2.svg'
import ic3 from '@/assets/imgs/ic-3.svg'
import ic4 from '@/assets/imgs/ic-4.svg'
import ic5 from '@/assets/imgs/ic-5.svg'

import img from '@/assets/imgs/bg-project.png'

import { useDarkModeStore } from '@/stores/darkMode'
import { useModalStore } from '@/stores/modal'
import { useDevice } from '@/utils/deviceMixin'
import MenuLanguage from './components/MenuLanguage.vue'
import MenuModal from './components/MenuModal.vue'

const dataMenu = [
  {
    key: 'HOME',
  },
  {
    key: 'ABOUT_ME',
  },
  {
    key: 'PROJECTS',
  },
  {
    key: 'TEACH',
  },
  {
    key: 'CONTACT',
  },
]

const dataTech = [
  { icon: icVue, tooltip: 'VueJS' },
  { icon: icType, tooltip: 'TypeScript' },
  { icon: icMongo, tooltip: 'MongoDB' },
  { icon: icJs, tooltip: 'JavaScript' },
  { icon: icTailwind, tooltip: 'Tailwind CSS' },
  { icon: icNode, tooltip: 'NodeJS' },
  { icon: icHtml, tooltip: 'HTML' },
  { icon: icCss, tooltip: 'CSS' },
]

const dataProject = [
  {
    image: img,
    title: 'Tsun Shop',
    content: 'TSUN_CONTENT',
    link: 'https://tsun-shop-frontend.vercel.app/',
    tech: 'VueJS, Tailwind, Typescript, NodeJS',
  },
  {
    image: img,
    title: 'Realtime Chat',
    content: 'CHAT_CONTENT',
    link: 'https://realtime-chat-nine-kappa.vercel.app/',
    tech: 'VueJS, Tailwind, Typescript, Socket',
  },
  {
    image: img,
    title: 'Dev Portfolio',
    content: 'PORTFOLIO_CONTENT',
    link: 'https://dev-portfolio-five-sooty.vercel.app/',
    tech: 'VueJS, Tailwind, Vuetify',
  },
]

const dataIcon = [ic1, ic2, ic3, ic4, ic5]
const darkModeStore = useDarkModeStore()
const modaltore = useModalStore()
const { isDesktop } = useDevice()

const scrollToSection = (id: string) => {
  if (id == 'HOME') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  const el = document.getElementById(id)
  if (el) {
    const headerOffset = 80
    const elementPosition = el.getBoundingClientRect().top + window.scrollY
    const offsetPosition = elementPosition - headerOffset

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    })
  }
}

onMounted(() => {
  darkModeStore.updateHtmlClass()
})
</script>

<template>
  <div
    :style="{
      transition: 'max-width 2s ease',
    }"
    class="bg-[#E0E8F6] dark:bg-[#1A1A1A] px-9 mx-auto lg:w-[970px] xl:w-full xl:max-w-[80%]"
  >
    <!-- Header -->
    <div class="scroll fixed top-0 left-0 right-0 z-8">
      <div
        class="flex items-center justify-between py-6 bg-[#E0E8F6] dark:bg-[#1A1A1A] mx-auto lg:w-[970px] xl:w-full xl:max-w-[80%] px-9"
      >
        <MenuLanguage />
        <ul v-if="isDesktop" class="text-xl font-medium text-[#05050] flex gap-10">
          <li
            v-for="(item, index) in dataMenu"
            :key="index"
            @click="scrollToSection(item.key)"
            class="hover:!text-[#4FC3F7] cursor-pointer text-[#666666] dark:!text-[#A7A7A7]"
          >
            {{ $t(`${item.key}`) }}
          </li>
        </ul>

        <div class="flex gap-8">
          <div>
            <input
              :checked="darkModeStore.isDark"
              @click="darkModeStore.toggleDarkMode"
              type="checkbox"
              class="theme-checkbox hidden"
              id="theme-toggle"
            />
            <label
              for="theme-toggle"
              class="theme-checkbox-label relative cursor-pointer rounded-full flex items-center justify-center gap-2"
            >
              <img src="@/assets/imgs/ic-light.svg" />
              <img src="@/assets/imgs/ic-dark.svg" />
            </label>
          </div>

          <button v-if="!isDesktop" @click="modaltore.openModal(true)">
            <img v-if="darkModeStore.isDark" src="@/assets/imgs/ic-menu.svg" />
            <img v-else src="@/assets/imgs/ic-menu-light.svg" />
          </button>
        </div>
      </div>
    </div>

    <!-- Introduce -->
    <div
      class="flex items-center justify-between lg:justify-around gap-20 py-6 !my-25 flex-col md:flex-row !mt-50"
    >
      <div class="font-bold text-4xl text-[#42446E] dark:text-[#D9D9D9]">
        <p class="mb-2">{{ $t('HELLO') }}</p>
        <p class="mb-2">{{ $t('I_AM') }}</p>
        <p class="mb-2 bg-gradient-to-r from-[#13B0F5] to-[#E70FAA] bg-clip-text text-transparent">
          {{ $t('FRONTEND_DEVELOPER') }}
        </p>
        <p class="mb-2">{{ $t('CONTENT') }}</p>
      </div>
      <div class="mx-3"><img src="@/assets/imgs/avatar.png" /></div>
    </div>

    <!-- About me -->
    <div id="ABOUT_ME" class="!py-13">
      <div>
        <p class="text-[#42446E] dark:text-[#D9D9D9] font-bold text-3xl text-center mb-8">
          {{ $t('ABOUT_ME') }}
        </p>
        <p class="text-[#666666] mb-3">{{ $t('CONTENT_1') }}</p>
        <p class="text-[#666666] mb-3">{{ $t('CONTENT_2') }}</p>
        <p class="text-[#666666]">{{ $t('CONTENT_3') }}</p>
      </div>
    </div>

    <!-- Tech stack -->
    <div id="TEACH" class="!py-13">
      <div class="text-center">
        <p class="text-[#42446E] dark:text-[#D9D9D9] font-bold text-3xl mb-4">{{ $t('TEACH') }}</p>
        <p class="text-[#666666]">{{ $t('TECH_CONTENT') }}</p>
      </div>
      <div class="flex justify-center flex-wrap gap-20 !mt-15">
        <div
          v-for="(item, index) in dataTech"
          :key="index"
          class="text-center"
          :title="item.tooltip"
        >
          <img :src="item.icon" :alt="item.tooltip" />
        </div>
      </div>
    </div>

    <!-- Projects -->
    <div id="PROJECTS" class="!py-13">
      <div class="text-center">
        <p class="text-[#42446E] dark:text-[#D9D9D9] font-bold text-3xl mb-4">
          {{ $t('PROJECTS') }}
        </p>
        <p class="text-[#666666]">{{ $t('PROJECT_CONTENT') }}</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 !my-15">
        <div
          v-for="(item, index) in dataProject"
          :key="index"
          class="shadow-xl/20 !rounded-2xl flex flex-col dark:bg-[#363636]"
        >
          <img :src="item.image" class="rounded-t-2xl" />
          <div class="!px-7 !pt-5 !pb-7 flex flex-col h-full">
            <p class="text-black dark:!text-[#D9D9D9] text-2xl font-medium mb-2">
              {{ item.title }}
            </p>
            <p class="text-[#666666] dark:text-[#D9D9D9]">{{ $t(item.content) }}</p>

            <div class="mt-auto">
              <p class="text-[#42446E] dark:text-[#D9D9D9] font-medium mt-2">
                {{ $t('TEACH_USED') }}: <span class="!font-normal">{{ item.tech }}</span>
              </p>

              <div class="flex items-center gap-3 mt-6">
                <img v-if="darkModeStore.isDark" src="@/assets/imgs/ic-link-black.svg" />
                <img v-else src="@/assets/imgs/ic-link-white.svg" />
                <a
                  class="leading-none underline text-black dark:!text-[#D9D9D9]"
                  :href="item.link"
                  target="_blank"
                  >{{ $t('LIVE_PREVIEW') }}</a
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- CONTACT -->
    <div id="CONTACT" class="!py-13 max-w-[700px] mx-auto">
      <div class="text-center">
        <p class="text-[#42446E] dark:text-[#D9D9D9] font-bold text-3xl mb-4">
          {{ $t('CONTACT') }}
        </p>
        <p class="text-[#666666]">{{ $t('CONTACT_CONTENT') }}</p>
      </div>
      <div class="!my-15">
        <v-form ref="form" class="text-black dark:!text-[#D9D9D9]">
          <p class="mb-2">{{ $t('NAME') }}</p>
          <v-text-field variant="outlined" :placeholder="$t('NAME')" required></v-text-field>

          <p class="mb-2">{{ $t('EMAIL') }}</p>
          <v-text-field variant="outlined" :placeholder="$t('EMAIL')" required></v-text-field>

          <p class="mb-2">{{ $t('MESSAGES') }}</p>
          <v-textarea :placeholder="$t('MESSAGES')" variant="outlined"></v-textarea>

          <div class="d-flex flex-column">
            <v-btn class="mt-4" color="success" block> {{ $t('SEND_MESSAGE') }} </v-btn>
          </div>
        </v-form>
      </div>
    </div>
  </div>
  <!-- Footer -->
  <v-divider :thickness="2" class="border-opacity-75 !my-10" color="#484E53"></v-divider>
  <div
    class="flex items-center justify-between pb-10 flex-col-reverse md:flex-row gap-8 px-9 mx-auto lg:w-[970px] xl:w-full xl:max-w-[80%]"
  >
    <p class="text-black dark:!text-[#D9D9D9] text-lg font-medium">@ 2025</p>
    <div class="flex items-center gap-3">
      <div v-for="(item, index) in dataIcon" :key="index" class="cursor-pointer">
        <img :src="item" />
      </div>
    </div>
  </div>

  <MenuModal v-if="!isDesktop" />
</template>

<style scoped></style>
