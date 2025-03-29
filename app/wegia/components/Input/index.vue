<template>
    <component 
      :is="inputComponent" 
      v-bind="$props" 
      @update:modelValue="$emit('update:modelValue', $event)"
      @update:erro="$emit('update:erro', $event)" 
    />
  </template>
  
<script setup lang="ts">
import InputRadioButton from './InputRadioButton.vue';
import InputSelect from './InputSelect.vue';
import InputText from './InputText.vue';
  
const props = defineProps({
    modelValue: [String, Boolean, Number],
    type: {
        type: String,
        default: 'text'
    },
    label: {
        type: String,
        default: ''
    },
    placeholder: {
        type: String,
        deafult: ''
    },
    erro: {
        type: String,
        default: ''
    },
    bloqueado: {
      type: Boolean,
      default: false
    },
    desabilitado: Boolean,
    obrigatorio: Boolean,
    icon: String,
    mask: String,
    regex: RegExp,
    opcoes: Array as () => { value: string, texto?: string, icon?: string }[]
});    
  
const inputComponent = computed(() => {
    switch (props.type) {
      case 'radio':
        return InputRadioButton;
      case 'select':
        return InputSelect
      default:
        return InputText;
    }
});
</script>
  