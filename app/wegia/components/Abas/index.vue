<template>
  <div class="abas-container">
    <div class="abas-wrapper">
      <button v-if="showPrev" class="seta esquerda" @click="scrollTabs(-1)">
        <i class="fa-solid fa-chevron-left"></i>
      </button>

      <div class="abas" ref="abasContainer">
        <button
          v-for="(tab, index) in tabs"
          :key="index"
          @click="emit('update:modelValue', slugify(tab))"
          :class="{ ativa: slugify(modelValue.toString()) === slugify(tab) }"
        >
          {{ tab }}
        </button>
      </div>

      <button v-if="showNext" class="seta direita" @click="scrollTabs(1)">
        <i class="fa-solid fa-chevron-right"></i>
      </button>
    </div>

    <div class="tab-content">
      <slot :name="slugify(modelValue.toString())"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'

const props = defineProps<{
  modelValue: string | number
  tabs: string[]
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
}>()

const abasContainer = ref<HTMLDivElement | null>(null)
const showPrev = ref(false)
const showNext = ref(false)

const updateArrows = () => {
  if (!abasContainer.value) return
  const container = abasContainer.value
  showPrev.value = container.scrollLeft > 0
  showNext.value =
    container.scrollLeft + container.clientWidth < container.scrollWidth
}

const slugify = (text: string) => {
  return text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ç/g, 'c')
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .toLowerCase()
}

const scrollTabs = (direction: number) => {
  if (!abasContainer.value) return
  const container = abasContainer.value
  const scrollAmount = container.offsetWidth * 0.6
  container.scrollBy({ left: scrollAmount * direction, behavior: 'smooth' })
}

onMounted(() => {
  updateArrows()
  window.addEventListener('resize', updateArrows)
  abasContainer.value?.addEventListener('scroll', updateArrows)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateArrows)
  abasContainer.value?.removeEventListener('scroll', updateArrows)
})
</script>

<style scoped lang="scss">
.abas-container {
  background-color: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  position: relative;

  .abas-wrapper {
    align-items: center;
    display: flex;
    padding: 0px 48px;

    .seta {
      border: none;
      cursor: pointer;
      color: $color-primary;
      font-size: 18px;
      position: absolute;
      top: 24px;
      transform: translateY(-50%);
      z-index: 2;
      transition: background 0.3s;
    }

    .esquerda {
      left: 24px;
    }

    .direita {
      right: 24px;
    }

    .abas {
      display: flex;
      flex-wrap: nowrap;
      overflow-x: auto;
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
      scroll-behavior: smooth;
      width: 100%;
      border-bottom: 2px solid #e0e0e0;

      &::-webkit-scrollbar {
        display: none;
      }

      button {
        background: none;
        border: none;
        padding: 12px 24px;
        font-size: 14px;
        color: #666;
        white-space: nowrap;
        flex: 0 0 auto;
        border-bottom: 2px solid transparent;
        transition: color 0.3s, border-color 0.3s;
        cursor: pointer;

        &:hover:not(.ativa) {
          color: $color-primary;
        }
      }

      button.ativa {
        color: $color-primary;
        border-bottom: 2px solid $color-primary;
        font-weight: 600;
        background: rgba(0, 0, 0, 0.05);
        border-radius: 4px;
      }
    }
  }

}

</style>
