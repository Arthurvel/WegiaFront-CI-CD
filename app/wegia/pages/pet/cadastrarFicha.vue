<template>
  <div class="cadastrar-ficha-medica">
    <div class="form-container">
      <div class="formularios">
        <FormsVariasSessoes 
          :titulo="titulo"
          :formulario="formulario"
          @enviarFormulario="enviarFormulario"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { cadastrarFichaMedicaPet } from '~/forms/pet/cadastrarFichaPet'

const router = useRouter()
const menuSectionStore = useMenuSectionStore()

menuSectionStore.setTitulo("Cadastrar Ficha Médica")
menuSectionStore.setComplemento("Preencha as informações da consulta do pet")

const titulo = 'Ficha Médica do Pet'
const formulario = reactive(cadastrarFichaMedicaPet)

const enviarFormulario = async () => {
  // const dadosFicha = extrairValoresFormulario(formulario)
  // const response = await enviarCadastroFichaMedica(criarFormData(dadosFicha))

  // if (response.status === 200) {
  //   limparCampos(formulario);
  //   router.push('/');
  // }
}
</script>

<style scoped lang="scss">
.cadastrar-ficha-medica {
  .form-container {
    display: flex;
    gap: 24px;
    padding: 48px;

    .formularios {
      width: 100%;
    }
  }
}
</style>
