<template>
    <button :type="type" @click="handleClick" :class="{'bloqueado': bloqueado, classExtra}" :disabled="bloqueado">{{ texto }}</button>
</template>

<script setup lang="ts">

defineProps({
    texto: String,
    classExtra: String,
    type: {
        type: String,
        default: 'button'
    },
    bloqueado: {
        type: Boolean,
        default: false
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

.bloqueado {
    cursor:not-allowed;
}
</style>