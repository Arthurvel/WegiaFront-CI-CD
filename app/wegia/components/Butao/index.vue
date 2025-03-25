<template>
    <button :type="type" @click="handleClick" :class="classExtra">{{ texto }}</button>
</template>

<script setup lang="ts">

defineProps({
    texto: String,
    classExtra: String,
    type: {
        type: String,
        default: 'button'
    }
})

const emit = defineEmits(['click-botao']);

const handleClick = () => {
  emit('click-botao');
};

</script>

<style scoped lang="scss">

button {
    background-color: $color-primary;
    border-radius: 8px;
    color: $color-tertiary;
    height: 32px;
    width: 100%;
}

button.erro {
    background: $color-error;
}

</style>