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
import FichaMedicaService from '~/service/FichaMedicaService'
import { criarFormData, extrairValoresFormulario, limparCampos } from '~/utils/form-utils'
import { cadastrarFichaMedicaPet } from '~/forms/pet/cadastrarFichaPet'
import type { FichaMedicaInterface } from '~/interface/Pet/FichaMedicaPetInterface'

const router = useRouter()
const menuSectionStore = useMenuSectionStore()

menuSectionStore.setTitulo("Cadastrar Ficha Médica")
menuSectionStore.setComplemento("Preencha as informações da consulta do pet")

const titulo = 'Ficha Médica do Pet'
const formulario = reactive(cadastrarFichaMedicaPet)

const enviarFormulario = async () => {
  const dadosFicha = extrairValoresFormulario(formulario)

  const idPet = dadosFicha.id_pet 

  try {
    const response = await FichaMedicaService.criarFichaMedica(idPet, criarFormData(dadosFicha))

    if (response?.status === 200 || response?.status === 201) {
      limparCampos(formulario)
      router.push('/ficha-medica') 
    }
  } catch (erro) {
    console.error("Erro ao cadastrar ficha médica:", erro)

  }
}

onMounted(async () => {
    await buscarFichaMedica()

    await FichaMedicaService.getFichaMedicaPorId()
})

const atualizarPaginadorCompleto = (f: FichaMedicaInterface) => {

    petAtendido: f.petAtendido;
    animalCastrado: f.animalCastrado;
    vermifugado: f.vermifugado;
    vacinado: f.vacinado;
    observacoes: f.observacoes;
}

const buscarFichaMedica = async () => {

    isLoading.value = true

    await FichaMedicaService.fetchFichaMedica(
        {

          petAtendido: petAtendido.value,
          animalCastrado: animalCastrado.value,
          vermifugado: vermifugado.value,
          vacinado: vacinado.value,
          observacoes: observacoes.value
            
        }
    ).then(response => {
        const f = FichaMedicaService.getFuncionarioPaginacao
        atualizarPaginadorCompleto(f)
    })
    
    isLoading.value = false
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
