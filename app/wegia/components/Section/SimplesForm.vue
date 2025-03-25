<template>
    <div class="simples-form">
        <h2 class="titulo" v-if="titulo">{{ titulo }}</h2>

        <form>
            <slot />

            <Butao 
                :texto="textoButao"
                class="butao"
                @click-botao="handleClick"
            />
        </form>

    </div>
</template>

<script setup lang="ts">

defineProps({
    titulo: String,
    textoButao: {
        type: String,
        default: 'Enviar'
    }
})

const emit = defineEmits(['enviar-formulario']); 

const handleClick = () => {
  emit('enviar-formulario');
};

</script>

<style scoped lang="scss">

.simples-form {
    .titulo {
        background-color: $color-tertiary;
        border-top-left-radius: 24px;
        border-top-right-radius: 24px;
        padding: 24px;
    }

    form {
        background-color: $color-white;
        border-bottom-left-radius: 24px;
        border-bottom-right-radius: 24px;
        display: flex;
        flex-direction: column;
        min-height: 120px;
        padding: 24px;

        .butao {
            align-self: flex-end;
            margin-top: 24px;
            font-weight: 700;
            height: 40px;
            width: 80px;
        }
    }
}

</style>