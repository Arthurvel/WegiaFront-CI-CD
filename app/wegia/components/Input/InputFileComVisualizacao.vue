<template>
    <div class="input-file-com-visualizacao">
      <div class="preview">
        <img v-if="previewUrl" :src=previewUrl alt="Imagem escolhida">
        <img v-else src='@/assets/img/sem_foto.png' alt="Imagem escolhida">
      </div>
  
      <input 
        type="file" 
        ref="fileInput" 
        id="fileInput" 
        class="hidden-input" 
        :accept="mimeTypes" 
        @change="previewImage"
      />

      <p class="erro" v-if="erro">{{ erro }}</p>

      <label for="fileInput">Escolher Foto</label>

      <slot name="embaixoImagem" ></slot>
    </div>
</template>
  
<script setup lang="ts">

const props = defineProps({
    modelValue: File, 
    erro: String,
    mimeType: {
        type: String,
        default: ""
    }
})

const emit = defineEmits(['update:modelValue'])

const previewUrl = computed(() => {
    if(!props.modelValue) return ''

    return URL.createObjectURL(props.modelValue);
})

const mimeTypes = computed(() => {
    return props.mimeType.split('|').map(type => `image/${type}`).join(',')
})

const previewImage = (event: Event) => {
    const file = (event.target as HTMLInputElement).files?.[0]
    if (file) {
        emit('update:modelValue', file)
    }
}

</script>
  
<style scoped lang="scss">

.input-file-com-visualizacao {
    align-items: center;
    background-color: $color-white;
    display: flex;
    flex-direction: column;
    font-family: Arial, sans-serif;
    gap: 15px;
    height: 100%;
    padding: 24px;
    width: 250px;

    .hidden-input {
        display: none;
    }

    .preview {
        width: 150px;
        height: 150px;
        border: 2px dashed #ccc;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        
        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
    }

    .erro {
        color: $color-error;
    }

    label {
        color: $color-white;
        background: $color-primary;
        border-radius: 8px;
        cursor: pointer;
        padding: 8px;

        &:hover {
            background: $color-primary-opacity;
        }
    }
}

</style>
  