<template>
  <Modal @fechar-modal="fecharModal" >
      <p>Novo Perfil</p>
      <div>
        <Forms
          :formulario="formulario"
          @enviarFormulario="enviar"
        />
      </div>
  </Modal>

</template>

<script setup lang="ts">

import {cadastrarPerfil, enviarCadastroPerfil} from '@/forms/Funcionario/perfil'

const emit = defineEmits(['enviar-modal', 'fechar-modal'])

const formulario = ref(cadastrarPerfil)


const enviar = async () => {
  try {
    await enviarCadastroPerfil(formulario.value)
    fecharModal()
  } catch (e) {
    throw e
  }
}

const fecharModal = () => {
  emit('fechar-modal')
}

</script>

<style lang="scss">

.modal  {
  width: 720px;

  p {
      margin-bottom: 24px;
      font-size: 20px;
  }

  .butoes {
      justify-content: flex-end;
      display: flex;
      gap: 16px;

      button {
          height: 40px;
      }
  }

}

</style>