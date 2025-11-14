<template>
  <Modal @fechar-modal="emit('fechar-modal')" >
      <p>{{ titulo }}</p>

      <Forms
        :formulario="formulario"
        @enviar-formulario="enviar"
      />

  </Modal>

</template>

<script setup lang="ts">

import { cadastrarGateway, enviarCadastrarGateway, enviarAtualizarGateway } from '~/forms/Contribuicao/Gateway'

const props = defineProps<{
  titulo: String,
  gateway?: ContribuicaoGatewayInterface | null
}>()
const emit = defineEmits(['fechar-modal', 'buscar'])

const formulario = ref<{ titulo: string; itens: FormularioInterface[] }>(cadastrarGateway)

const enviar = async () => {
  try {
    let data;

    if(props.gateway) {
      data = await enviarAtualizarGateway(props.gateway.id, formulario.value)
    } else {
      data = await enviarCadastrarGateway(formulario.value)
    }

    if(data?.status == 422) return

    emit('buscar')
    emit('fechar-modal')
  } catch(e) {
    console.error('Erro:', e)
  }
}

onMounted(() => {
  if(props.gateway) preencherFormulario(props.gateway, [formulario.value])
})

onUnmounted(() => {
  limparCampos([formulario.value])
})

</script>