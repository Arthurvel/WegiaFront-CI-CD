<template>

  <div class="saude-cadastrar-ficha-medica">

    <Forms
      v-if="!isLoading"
      :formulario="formulario"
      @enviarFormulario="cadastrar"
    />

    <Loading v-else />
  </div>

</template>

<script setup lang="ts">

import { cadastrarFichaMedica, enviarFichaMedica } from '~/forms/Saude/CadastrarFichaMedica';

//definePageMeta({
//  middleware: ['permissao'],
//  permission: Permissao.CRIAR_PET
//})

const menuSectionStore = useMenuSectionStore()
const pessoaStore = usePessoaStore()

menuSectionStore.setTitulo("Cadastrar Ficha médica")
menuSectionStore.setComplemento("Cadastre a ficha médica do paciente")

const formulario = ref(cadastrarFichaMedica)
const isLoading = ref(true)

const cadastrar = async () => {
    await enviarFichaMedica(formulario.value)
}

onMounted(async () => {
  isLoading.value = true
  await pessoaStore.fetchParaFiltro()
  isLoading.value = false
})


</script>

<style scoped lang="scss">

.saude-cadastrar-ficha-medica {
    padding: 12px;

    @include lg {
        padding: 24px;
    }

}

</style>