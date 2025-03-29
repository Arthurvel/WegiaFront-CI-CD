<template>
    <SectionTabelaFiltroPaginacao 
    :cabecalhos="[
        { nome: 'Arquivo', chave: 'nome_docfuncional' },
        { nome: 'Data', chave: 'data' },
        { nome: 'Ação', chave: 'acao' },
    ]" 
    :linhas="documentos"
    :acao="['deletar']"
    :orderBy="orderBy"
    :buscar="buscar"
    :itensPorPagina="itensPorPagina"
    :paginaAtual="paginaAtual"
    :ultimaPagina="ultimaPagina"
    :totalItens="totalItens"
    textoBotao="Adicionar Arquivo"
    @click-botao="documentoStore.setModal"
    @excluir="excluir"
    @update:pagina-atual="paginaAtual = $event"
    @update:buscar="buscar = $event"
    @update:itens-por-pagina="itensPorPagina = $event"
    @update:order-by="orderBy = $event"
/>

<ModalCadastrarFuncionarioArquivo v-if="modalAberto" @enviar-modal="enviarArquivo" />
</template>

<script setup lang="ts">

const props = defineProps({
    id_funcionario: {
        type: Number,
        required: true
    }
})

const documentoStore = useDocumentoStore()
const modalAberto = computed(() => documentoStore.getModalAberto)

const documentos = computed(() => {
    const items = documentoStore.getDocumentos.items

    if (!items) return {}

    return items
})
const documento = computed(() => documentoStore.getDocumento)

const orderBy = ref({orderBy: 'arquivo', tipoOrderBy: 'ASC'})
const buscar = ref('')
const itensPorPagina = ref(10)
const paginaAtual = ref(1)
const ultimaPagina = ref(1)
const totalItens = ref(10)

const excluir = () => {

}

const enviarArquivo = async (dados: {arquivo: File, id_docfuncional: number}) => {
    const formData = new FormData();
    formData.append('arquivo', dados.arquivo)
    formData.append('id_docfuncional', dados.id_docfuncional)

    await documentoStore.fetchCadastrarTipoDocumento(formData, props.id_funcionario)
}

const buscarDocumentos = async () => {
    await documentoStore.fetchDocumentos(props.id_funcionario, {
        buscar:  buscar.value,
        itensPorPagina: itensPorPagina.value,
        pagina: paginaAtual.value,
        ordenacao: orderBy.value.orderBy,
        tipoOrdenacao: orderBy.value.tipoOrderBy
    }).then(() => {
        const docLocal = documentoStore.getDocumentos

        itensPorPagina.value = docLocal.itensPorPagina
        paginaAtual.value = docLocal.paginaAtual
        ultimaPagina.value = docLocal.totalPaginas
        totalItens.value = docLocal.totalItens
    })
}

watch([buscar, itensPorPagina, paginaAtual, orderBy, documento], async () => {
    await buscarDocumentos()
})

onMounted(async () => {
    await buscarDocumentos()
})

</script>