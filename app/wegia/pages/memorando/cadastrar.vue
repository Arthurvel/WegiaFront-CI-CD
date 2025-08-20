<template>
  <div class="memorando-cadastrar">
    <Forms
      v-if="!loading"
      :formulario="formulario"
      @enviarFormulario="enviarForm"
    />

    <Loading v-else />
  </div>
</template>

<script setup lang="ts">

import { cadastrarMemorando, enviarCadastarMemorando } from '@/forms/Memorando/CadastrarMemorando'
import { limparCampos } from '@/utils/FormDataTransform'

const funcionarioStore = useFuncionarioStore()
const alertStore = useAlertStore()

const loading = ref(true)
const formulario = ref(cadastrarMemorando)

const params = {
  permissao: 'Criar Memorando'
}

const fetchFuncionarios = async () => {
  loading.value = true
  try {
    await funcionarioStore.fetchTodosFuncionarios(params)
  } catch (e) {
    console.log(e)
  } finally {
    loading.value = false
  }
}

const enviarForm = async () => {
  try {
    const data = await enviarCadastarMemorando(formulario.value)

    if(data && data.status == 422) return alertStore.mostrarAlerta('error', 'Verifique os campos enviados!')
    alertStore.mostrarAlerta('success', 'Memorando cadastrado com sucesso!')
    limparCampos([formulario.value])
  } catch (e) {
    alertStore.mostrarAlerta('error', 'Erro ao cadastrar memorando')
  }
}

fetchFuncionarios()

</script>

<style scoped lang="scss">

.memorando-cadastrar {
  @include lg {
    padding: 48px;
  }
}

</style>