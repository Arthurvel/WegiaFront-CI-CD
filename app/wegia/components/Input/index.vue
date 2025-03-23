<template>
    <div class="input">
        <input 
            :type="type" 
            :placeholder="placeholder" 
            :class="styleInput" 
            :value="modelValue"
            @input="handleInput"
        />
        <span class="icon" v-if="icon">
            <i :class="icon"></i>
        </span>
    </div>
</template>

<script setup lang="ts">

const props = defineProps({
    modelValue: String,
    type: {
        type: String,
        deafult: 'text'
    },
    placeholder: {
        type: String,
        deafult: ''
    },
    icon: String
})  

const emit = defineEmits(['update:modelValue']);

const styleInput = computed(() => {
    let classe = '';
    if(props.icon) {
        classe = "espacamentoNaEsquerda "; 
    } 

    return classe
})

const handleInput = (event: Event) => {
    const target = event.target as HTMLInputElement;
  if (target) {
    emit('update:modelValue', target.value);
  }
}

</script>

<style scoped lang="scss">

.input {
    position: relative;

    input {
        background-color: $color-tertiary;
        border: none;
        border-radius: 8px;
        font-size: 16px;
        height: 48px;
        padding: 0 16px;
        width: 100%;

        &.espacamentoNaEsquerda {
            padding-left: 56px;
        }
    }

    .icon {
        border-right: 1px solid $color-septenary;
        color: $color-primary;
        left: 12px;
        padding-right: 16px;
        pointer-events: none;
        position: absolute; 
        top: 50%;
        transform: translateY(-50%);
    }
}

</style>