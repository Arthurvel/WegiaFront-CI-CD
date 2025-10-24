<template>
  <Modal @fechar-modal="emit('fechar-modal')" >
      <p>Cadastrar {{ titulo }}</p>

      <Forms
        :formulario="formulario"
        @enviar-formulario="enviar"
      />

  </Modal>

</template>

<script setup lang="ts">

import type { FetchError } from 'ofetch'
import { cadastrarTipoMovimentacao, enviarTipoMovimentacao } from '~/forms/Material/tipoMovimentacao'
import { TipoMovimentacaoEnum } from '~/constants/Material/TipoMovimentacaoEnum'

const props = defineProps<{
  titulo: String,
  tipo?: TipoMovimentacaoEnum | null
}>()

const alertStore = useAlertStore()

const emit = defineEmits(['fechar-modal', 'buscar'])

const formulario = ref<{ titulo: string; itens: FormularioInterface[] }>(cadastrarTipoMovimentacao)

const enviar = async () => {
  try {
    let data = await enviarTipoMovimentacao(formulario.value)

    if(data?.status == 422) return

    emit('buscar')
    emit('fechar-modal')
    alertStore.mostrarAlerta('success', `${props.titulo} cadastrado com sucesso!`)
  } catch(e) {
    const err = e as FetchError<ErroApiInterface>

    if (err.response?._data?.errors?.nome?.some((msg : string) => msg.includes('único'))) alertStore.mostrarAlerta('error', `Nome ja existe!`)

  }
}

onMounted(() => {
  if(props.tipo) {
    setItemDesabilitadoPorNome(formulario.value, 'tipo', true)
    preencherFormulario({tipo: props.tipo}, [formulario.value])
  }
})

onUnmounted(() => {
  limparCampos([formulario.value])
})

</script>