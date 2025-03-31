<template>
    <Modal @fechar-modal="fecharModal" >
        <p>Adicionar informação adicional</p>

        <div>
            <span>Descrição</span>
            <InputSelect 
                v-model="selectValue.value" 
                :erro="selectValue.erro" 
                :opcoes="select" 
                :storeOpcoes="{
                    store: useFuncionarioStore,
                    abrirModal: 'setModalOutrasListaInfosAberto'
                }"
            />

            <span>Dados</span>
            <InputTextArea 
                v-model="textAreaValeu.value" 
                :erro="textAreaValeu.erro"
            />

        </div>
        <div class="butoes">
            <Butao texto="Cancelar" :class="'erro'" @click-botao="fecharModal" />
            <Butao texto="Ok" @click-botao="enviar" />
        </div>
    </Modal>

    <ModalCadastrarOutraListaInformacao v-if="modalListaAberto"/>
</template>

<script setup lang="ts">

import { ModalCadastrarOutraListaInformacao } from '#components'

const funcionarioStore = useFuncionarioStore()
const alertStore = useAlertStore()
const modalListaAberto = computed(() => funcionarioStore.getModalOutraListaInfos)

const select = computed(() => {
    return funcionarioStore.getListaInfos.map(f => {
        return {
            value: f.idfuncionario_listainfo,
            texto: f.descricao
        }
    })
})

const selectValue = reactive({
    value: 0,
    erro: ''
})

const textAreaValeu = reactive({
    value: '',
    erro: ''
})

const enviar = async () => { 
    selectValue.erro = '' 
    textAreaValeu.erro = ''

    if(selectValue.value <= 0 || !selectValue.value) {
        selectValue.erro = "Campo obrigatorio!"
    }

    if(textAreaValeu.value.length < 1) {
        textAreaValeu.erro = "Campo obrigatorio!"
    }

    if(textAreaValeu.erro.length > 0 || selectValue.erro.length > 0) return

    const json = {
        dado: textAreaValeu.value
    }

    const id_funcionario = funcionarioStore.getFuncionario.id_funcionario
    funcionarioStore.fetchCadastrarFuncionarioOutrasInfos(id_funcionario, selectValue.value, json).then(() => {
        alertStore.mostrarAlerta('success', "Informações adicionais cadastradas com sucesso!")
        fecharModal()
    }).catch(() => {
        alertStore.mostrarAlerta('error', "Não foi realizar o cadastro")
    })
}

const fecharModal = () => {
    funcionarioStore.setModalOutrasInfosAberto()
} 

const fetchSelect = async () => {

    if(funcionarioStore.getListaInfos.length == 0) {
        await funcionarioStore.fetchFuncionarioOutraListaInfos()
    }

}

onMounted(async () => {
    await fetchSelect()
})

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
            width: 15%;
            height: 40px;
        }
    }

}

</style>