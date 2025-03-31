<template>
    <div>
        <SectionBoxPages :itens="menuConfig" />
    </div>
</template>

<script setup>

import { menuConfigMixin } from '~/mixins/menuConfigMixin';

const menuConfig = menuConfigMixin;

</script>