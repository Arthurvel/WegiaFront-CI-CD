<template>
    <div :class="{'menu-fechado': menuFechado, 'menu': true}">
        <div class="menu-titulo">
            <span v-show="!menuFechado">Menu</span>
            <div class="menu-hamburguer" @click="toggleMenu">
                <i :class="menuFechado ? 'fas fa-chevron-right' : 'fas fa-chevron-left'"></i>
            </div>
        </div>

        <div class="navbar" v-if="!menuFechado">
            <MenuNavBar />
        </div>
    </div>
</template>

<script setup lang="ts">

const menuFechado = ref(true);

const toggleMenu = () => {
    menuFechado.value = !menuFechado.value;
};
</script>

<style scoped lang="scss">

.menu {
    background-color: $color-septenary;
    height: 100%;
    position: fixed;
    transition: width 1s ease;
    width: 100%;
    z-index: 1000;
    
    @include sm {
        width: 460px;
    }

    @include md {
        background-color: none;
        position: relative;
    }
}

.menu-fechado {
    width: 64px; 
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
