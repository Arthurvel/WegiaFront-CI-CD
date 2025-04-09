<template>
    <div class="cadastrar-pet">
        <BreadCrumbTimeLine 
            :steps="etapas"
            :currentStep="etapaAtual"
            @navigate="handleStepChange"
        />

        <div class="form-container">

            <InputFileComVisualizacao 
                v-model="imagemForm.value" 
                :erro="imagemForm.erro"
                :mimeType="imagemForm.mimeType"
                v-if="etapaAtual == 2"
            />

            <div class="formularios">
                
                <FormsVariasSessoes 
                    v-if="etapaAtual == 1"
                    :titulo="titulo"
                    :formulario="primeiroForm"
                    @enviarFormulario="enviarPrimeiroFormulario"
                />
    
                <FormsVariasSessoes 
                    v-if="etapaAtual == 2"
                    :titulo="titulo"
                    :formulario="segundoForm"
                    @enviarFormulario="enviarSegundoFormulario"
                />
            </div>
            
        </div>
    </div>
</template>

<script setup lang="ts">

import { cadastrarPet, cadastrarPetIdentificacao, enviarCadastroPet, enviarCadastroPetIdentificacao } from '~/forms/Pet/cadastrarPet';
import { criarFormData } from '~/utils/FormDataTransform';

const router = useRouter();
const menuSectionStore = useMenuSectionStore()

menuSectionStore.setTitulo("Cadastrar Pet")
menuSectionStore.setComplemento("Digite o identificador do pet")

const etapas = [
    { label: 'Identificação do Pet', icon: 'fa-solid fa-paw' },
    { label: 'Cadastrar Pet', icon: 'fa-solid fa-dog' }
]
const etapaAtual = ref(1);
const titulo = computed(() => etapas[etapaAtual.value - 1].label)

const primeiroForm = reactive(cadastrarPetIdentificacao)
const segundoForm = reactive(cadastrarPet)
const imagemForm = reactive({ value: null, erro: '', mimeType: 'png|jpg|jpeg' })

const enviarPrimeiroFormulario = async () => {
    const data = await enviarCadastroPetIdentificacao(primeiroForm)
    
    if (data.status === 200 || data.status === 404) {
        limparCampos(segundoForm)
        preencherFormulario(data.json, segundoForm)
        etapaAtual.value++
    }
}

const enviarSegundoFormulario = async () => {
    const data = await enviarCadastroPet(segundoForm, imagemForm)

    if (data.status === 200) {
        limparCampos(primeiroForm)
        limparCampos(segundoForm)
        imagemForm.value = null
        router.push('/')
    }
}

const handleStepChange = (index: number) => {
    if (index + 1 <= etapaAtual.value) etapaAtual.value = index + 1
}

</script>

<style scoped lang="scss">
.cadastrar-pet {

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
