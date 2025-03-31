<template>
    <ul>
        <MenuItens 
            v-for="(item, index) in menuConfig"
            :key="index"
            :texto="item.nome"
            :icone="item.icone"
            :link="item.link"
            :subMenu="item.submenu"
            class="itens-menu"
        />
    </ul>
</template>

<script setup lang="ts">
import { menuConfigMixin } from '~/mixins/menuConfigMixin';

const menuConfig = menuConfigMixin;
</script>

<style scoped lang="scss">
ul {
    display: flex;
    flex-direction: column;

    .itens-menu {
        height: 48px;

        &:hover {
            background-color: rgb(33, 38, 45);
            cursor: pointer;
        }
    }
}
</style>
