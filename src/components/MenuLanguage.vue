<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

import VNflag from '@/assets/imgs/vn.svg'
import USflag from '@/assets/imgs/us.svg'
import JPflag from '@/assets/imgs/jp.svg'
import CNflag from '@/assets/imgs/cn.svg'
import KRflag from '@/assets/imgs/kr.svg'

const { locale } = useI18n()

const dataLanguage = [
  {
    title: 'VNE',
    locale: 'vi_VN',
    flag: VNflag,
  },
  {
    title: 'ENG',
    locale: 'en_US',
    flag: USflag,
  },
  {
    title: 'JPN',
    locale: 'ja_JP',
    flag: JPflag,
  },
  {
    title: 'KR',
    locale: 'ko_KR',
    flag: KRflag,
  },
  {
    title: 'CN',
    locale: 'zh_CN',
    flag: CNflag,
  },
]

const storedLocale = localStorage.getItem('locale') || 'vi_VN'
const defaultLanguage = dataLanguage.find((item) => item.locale === storedLocale) || dataLanguage[0]
const flag = ref(defaultLanguage.flag)
const language = ref(defaultLanguage.title)

const handleChange = (title: string, localeValue: string, flagValue: string) => {
  localStorage.setItem('locale', localeValue)
  language.value = title
  locale.value = localeValue
  flag.value = flagValue
}
</script>

<template>
  <v-menu>
    <template v-slot:activator="{ props: menu }">
      <v-btn
        v-bind="menu"
        variant="outlined"
        size="large"
        class="font-normal rounded-lg !border-[#666666] !bg-[#efefef] dark:!bg-[#2a2a2a] max-h-40 !min-w-[164px]"
      >
        <div class="w-100 d-flex align-center justify-space-between gap-3">
          <div class="d-flex align-center">
            <img
              :src="flag"
              class="rounded-full flag bg-transparent"
              style="width: 24px; height: 24px"
            />
            <span class="ml-2 !text-sm !capitalize text-[#666666] dark:!text-[#A7A7A7]">{{
              $t(language)
            }}</span>
          </div>
        </div>
      </v-btn>
    </template>

    <v-list class="!bg-[#efefef] dark:!bg-[#2a2a2a]">
      <v-list-item
        v-for="(item, index) in dataLanguage.filter((item) => item.title !== language)"
        v-show="item.title == ''"
        :key="index"
        class="d-flex align-center cursor-pointer"
        @click="handleChange(item.title, item.locale, item.flag)"
      >
        <template v-slot:prepend>
          <v-avatar size="24">
            <img :src="item.flag" width="24" height="24" class="obj-cover flag" />
          </v-avatar>
        </template>
        <v-list-item-title class="!text-sm !capitalize text-[#666666] dark:!text-[#A7A7A7]">
          {{ $t(item.title) }}
        </v-list-item-title>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<style scoped></style>
