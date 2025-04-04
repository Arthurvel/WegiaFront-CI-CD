<template>
    <Modal @fechar-modal="fecharModal" >
        <p>Adicionar arquivo</p>
        <div>
            <p>Tipo de arquivo</p>
            <InputSelect 
                v-model="selectValue.value" 
                :erro="selectValue.erro" 
                :opcoes="opcoes" 
                :storeOpcoes="{
                    store: useDocumentoStore,
                    abrirModal: 'setTipoModal'
                }"
            />

            <p>Arquivo</p>
            <InputFile v-model="arquivoValue.value" :erro="arquivoValue.erro" :accept="arquivoValue.mimeType" />
        </div>
        <div class="butoes">
            <Butao texto="Cancelar" :class="'erro'" @click-botao="fecharModal" />
            <Butao texto="Ok" @click-botao="enviar" />
        </div>
    </Modal>

    <ModalCadastrarBaseCadastroTexto 
        v-if="modalTipoAberto"
        texto="Cadastrar Tipo de arquivo" 
        @fechar-modal="documentoStore.setTipoModal" 
        @enviar-modal="enviarTipoDocumento" 
    />
</template>

<script setup lang="ts">

defineProps({
    placeholder: String,
})
const emit = defineEmits(['enviar-modal', 'fechar-modal'])

const documentoStore = useDocumentoStore()
const alertStore = useAlertStore()

const opcoes = computed(() => documentoStore.getTipoDocumentosParaSelect)
const modalTipoAberto = computed(() => documentoStore.getModalTipoAberto)

const selectValue = reactive({
    value: 0,
    erro: ''
})

const arquivoValue = reactive({
    value: null,
    erro: '',
    mimeType: 'png|jpg|jpeg|pdf'
})

const enviarTipoDocumento = async (texto: string) => {
    const json = {
        nome_docfuncional: texto,
        descricao_docfuncional: ''
    }

    await documentoStore.fetchCadastrarTipoDocumento(json).then(() => {
        documentoStore.setTipoModal()
        alertStore.mostrarAlerta('success', "Tipo de documento cadastrado com sucesso!")
    }).catch(() => {
        alertStore.mostrarAlerta('error', "Não foi possivel cadastrar o tipo de documento.")
    })
} 

const enviar = () => {
    selectValue.erro =  ""
    arquivoValue.erro =  ""

    if(selectValue.value == 0) selectValue.erro = "Campo Obrigatorio!"
    
    if(arquivoValue.value == null) arquivoValue.erro = "Campo Obrigatorio!"

    arquivoValue.erro = ValidateForm.arquivoValidacao(arquivoValue.value, arquivoValue.mimeType, true)

    if(selectValue.erro || arquivoValue.erro) return

    emit('enviar-modal', {arquivo: arquivoValue.value, id_docfuncional: selectValue.value})
}

const fecharModal = () => {
    emit('fechar-modal')
}

onMounted(async () => {
    await documentoStore.fetchTipoDocumento()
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