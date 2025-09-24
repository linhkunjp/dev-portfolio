<template>
  <div
    :class="[
      {
        'transform-0 transition ': !isDesktop && !modaltore.isOpen,
        'transform-100': isDesktop,
        'right-0': isMobile,
      },
    ]"
    class="h-screen bg-[#E0E8F6] dark:bg-[#17191C] w-[300px] fixed left-0 top-0 bottom-0 z-10 transition"
  >
    <ul class="text-xl font-medium text-[#05050] flex flex-col gap-6 !mt-20 ml-12">
      <li
        v-for="(item, index) in dataMenu"
        :key="index"
        @click="scrollToSection(item.key)"
        class="hover:!text-[#4FC3F7] cursor-pointer text-[#666666] dark:!text-[#A7A7A7] text-3xl font-semibold"
      >
        {{ $t(`${item.key}`) }}
      </li>
    </ul>
  </div>
  <!-- Overlay -->
  <div
    @click="modaltore.openModal(false)"
    :class="{ 'visible opacity-100': modaltore.isOpen }"
    class="overlay fixed inset-0 invisible opacity-0 z-8"
  ></div>
</template>

<script setup lang="ts">
import { useDevice } from '@/utils/deviceMixin'
import { useModalStore } from '@/stores/modal'

const { isMobile, isDesktop } = useDevice()
const modaltore = useModalStore()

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

const scrollToSection = (id: string) => {
  modaltore.openModal(false)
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
</script>

<style lang="css" scoped>
.transform-100 {
  -webkit-transform: translateX(0);
  transform: translateX(0);
}

.transform-0 {
  -webkit-transform: translateX(-100%);
  transform: translateX(-100%);
}

.overlay {
  background: rgba(0, 0, 0, 0.8);
  transition: all 200ms linear;
}

.transition {
  -ms-transition: transform 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
  -webkit-transition: transform 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
  transition: transform 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
</style>
