<template>
    <div class="input-checkbox">
      <div class="input-container">
        <label v-if="label" class="input-checkbox-label">
          {{ label }}
          <span v-if="obrigatorio">*</span>
        </label>
  
        <div class="checkbox-container">
          <div v-for="(opcao, index) in opcoes" :key="index" class="checkbox-item">
            <input
              type="checkbox"
              :id="'checkbox-' + opcao.value"
              :checked="modelValue.includes(opcao.value)"
              @change="onCheckboxChange(opcao.value)"
              :disabled="bloqueado"
              :class="{'bloqueado': bloqueado}"
            />
            <label :for="'checkbox-' + opcao.value">{{ opcao.texto }}</label>
          </div>
        </div>
  
        <p v-if="erro" class="erro">{{ erro }}</p>
      </div>
    </div>
  </template>
  
<script setup lang="ts">
const props = defineProps({
    modelValue: {
      type: Array as () => (string | number)[],
      default: () => []
    },
    label: String,
    obrigatorio: Boolean,
    erro: String,
    bloqueado: {
      type: Boolean,
      default: false
    },
    opcoes: {
      type: Array as () => { texto: string, value: string | number }[],
      required: true
    }
  });
  
const emit = defineEmits(['update:modelValue']);
  
const onCheckboxChange = (value: string | number) => {
    let newValues = [...props.modelValue];
  
    if (newValues.includes(value)) {

      newValues = newValues.filter(item => item !== value);
    } else {

      newValues.push(value);
    }
  

    emit('update:modelValue', newValues);
};
</script>
  
<style scoped lang="scss">
  .input-checkbox {
    margin-bottom: 16px;
  
    .input-container {
        align-items: center;
        display: flex;
        flex-direction: row;
        gap: 8px;
  
        .input-checkbox-label {
            color: $color-octonary;
            display: block;
            width: 136px;
    
            span {
                color: $color-error;
            }
        }
  
        .checkbox-container {
            display: flex;
            flex-direction: row;
            gap: 8px;
  
            .checkbox-item {
                display: flex;
                align-items: center;
                gap: 8px;
        
                input[type="checkbox"] {
                    width: 20px;
                    height: 20px;
                    cursor: pointer;
                }

                input.bloqueado {
                    cursor: not-allowed;
                }
    
                label {
                    font-size: 16px;
                }
            }
        }
    }
  
    .erro {
      color: $color-error;
    }
  
    
}
</style>
  