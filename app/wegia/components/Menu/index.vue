<template>
  <div :class="['menu', { 'menu-fechado': menuFechado }]">
    <div class="menu-titulo">
      <span v-show="!menuFechado"></span>
      <div class="menu-hamburguer" @click="$emit('toggle')">
        <i :class="menuFechado ? 'fas fa-chevron-right' : 'fas fa-chevron-left'"></i>
      </div>
    </div>

    <div class="navbar" >
        <MenuNavBar :menuFechado="menuFechado" />
    </div>
  </div>
</template>

<script setup lang="ts">

const props = defineProps<{
  menuFechado: boolean
}>()

defineEmits([ 'toggle'])

const isMobile = ref(false)

const checkWidth = () => {
  isMobile.value = window.innerWidth <= 768
}

onMounted(() => {
  checkWidth()
  window.addEventListener('resize', checkWidth)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', checkWidth)
})

</script>

<style scoped lang="scss">
.menu {
  background-color: $color-septenary;
  height: 100vh;
  position: fixed;
  left: 0;
  transition: width 0.3s ease;
  width: 100%;
  z-index: 1000;

  transition: transform 0.3s ease;

  transform: translateX(-100%);

  &.menu-fechado {
    transform: translateX(-100%);
    width: 64px;

    @include md {
      transform: none
    }
  }
  &:not(.menu-fechado) {
    transform: translateX(0);

    @include md {
      transform: none
    }
  }

  @include md {
    width: 360px;
    transform: none;
  }

}

.menu-titulo {
  display: flex;
  justify-content: space-between;
  min-height: 64px;
  padding: 16px 0px 16px 16px;
  position: relative;

  span {
    font-size: 24px;
  }

  .menu-hamburguer {
    align-items: center;
    display: flex;
    height: 100%;
    font-size: 24px;
    justify-content: center;
    position: absolute;
    right: 0;
    top: 0;
    width: 64px;
    cursor: pointer;

    i {
      color: $color-tertiary;
    }
  }
}
</style>
