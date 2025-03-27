<template>
    <div class="cadastrar-funcionario">
        <BreadCrumbTimeLine 
            :steps=etapas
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

        <ModalCadastrarSituacao v-if="modalSituacaoAberto" />
        <ModalCadastrarCargo v-if="modalCargoAberto" />
    </div>
</template>

<script setup lang="ts">

import { cadastrarFuncionario, cadastrarFuncionarioCpf } from '~/forms/Funcionario/cadastrarFuncionario';
import { criarFormData } from '~/utils/FormDataTransform';

const router = useRouter();
const menuSectionStore = useMenuSectionStore()
const situacaoStore = useSituacaoStore()
const cargoStore = useCargoStore()
const pessoaStore = usePessoaStore()
const alertStore = useAlertStore()
const funcionarioStore = useFuncionarioStore()

menuSectionStore.setTitulo("Cadastrar Funcionario")
menuSectionStore.setComplemento("Digite seu CPF")

const modalSituacaoAberto = computed(() => situacaoStore.getModalAberto)
const modalCargoAberto = computed(() => cargoStore.getModalAberto)

const etapas = [
    { label: 'Adicionar CPF', icon: 'fa-solid fa-id-card' },
    { label: 'Cadastrar Funcionario', icon: 'fa-solid fa-user-plus' }
]
const etapaAtual = ref(1);
const titulo = computed(() => etapas[etapaAtual.value - 1].label)

const primeiroForm = reactive(cadastrarFuncionarioCpf)
const segundoForm = reactive(cadastrarFuncionario)
const imagemForm = reactive({ value: null, erro: '', mimeType: 'png|jpg|jpeg'})

const enviarPrimeiroFormulario = async () => {
    const validacao = ValidateForm.validate(primeiroForm)

    if(!validacao) return

    const formData = criarFormData(primeiroForm)
    const cpf = formData.get("cpf") as string
    await pessoaStore.fetchPorCpf(cpf).then(() => {
        const pessoa = pessoaStore.getPessoaPorCpf
        
        if(pessoa && Object.keys(pessoa).length > 0) {
            preencherFormulario(pessoa, segundoForm)
            alertStore.mostrarAlerta('info', 'Pessoa ja existe no sistema, cadastre as informações que faltam')
        } else {
            const formData = criarFormData(primeiroForm)
            const json = formDataParaJson(formData)

            preencherFormulario(json, segundoForm)
            alertStore.mostrarAlerta('info', 'Cadastre as informações que faltam')
        }
    })

    etapaAtual.value++
}

const enviarSegundoFormulario = async () => {
    const validacao1 = ValidateForm.validate(segundoForm)
    imagemForm.erro = ValidateForm.arquivoValidacao(imagemForm.value, imagemForm.mimeType)

    if(!validacao1 && imagemForm.erro.length > 0) return
    
    const formData = criarFormData(segundoForm)
    console.log(imagemForm.value)
    if (imagemForm.value) {
        formData.append('imagem', imagemForm.value);
    }

    const json = formDataParaJson(formData);

    await funcionarioStore.fetchCadastrarFuncionario(json).then((response) => {
        alertStore.mostrarAlerta('success', 'Funcionario cadastrado com sucesso!')
        limparCampos(primeiroForm)
        limparCampos(segundoForm)
        imagemForm.value = null
        router.push('/')
    }).catch(e => {
        console.log(segundoForm)
        console.log(e)
        alertStore.mostrarAlerta('error', 'Erro ao realizar o cadastro!')
    })
}

const handleStepChange = (index: number) => {
    if(index + 1 <= etapaAtual.value) etapaAtual.value = index + 1
    
}

</script>

<style scoped lang="scss">

.cadastrar-funcionario {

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