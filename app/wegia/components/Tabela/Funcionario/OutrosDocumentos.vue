<template>
    <SectionTabelaFiltroPaginacao 
        :cabecalhos="[
            {nome: 'descrição', chave: 'descricao'},
            {nome: 'dado', chave: 'dado'},
            {nome: 'ação', chave: 'acao'}
        ]"
        :linhas="outrasInfos"
        :acao="['deletar']"
        :orderBy="opcoesOrderBy"
        :buscar="opcoesBuscar"
        :itensPorPagina="opcoesItensPorPagina"
        :paginaAtual="opcoesPaginaAtual"
        :ultimaPagina="opcoesUltimaPagina"
        :totalItens="opcoesTotalItens"
        :textoBotao="textoBotao"
        @click-botao="outrasInfosStore.setModalOutrasInfosAberto"
        @excluir="excluirOpcao"
        @update:pagina-atual="opcoesPaginaAtual = $event"
        @update:buscar="opcoesBuscar = $event"
        @update:itens-por-pagina="opcoesItensPorPagina = $event"
        @update:order-by="opcoesOrderBy = $event"
    />

    <ModalCadastrarOutraInformacao v-if="modalOutraInformacao" />
</template>

<script setup lang="ts">

const props = defineProps({
    id_funcionario: {
        type: Number,
        required: true
    }
})

const outrasInfosStore = useOutrasInfosStore()
const alertStore = useAlertStore()

const outrasInfos = computed(() => {
    const items = outrasInfosStore.getOutrasInfosPaginacao.items

    if (!items) return []

    return items.map(f => {
        return {
            id: f.idfunncionario_outrasinfo,
            descricao: f.lista_info.descricao,
            dado: f.dado
        }
    })
})

const modalOutraInformacao = computed(() => outrasInfosStore.getModalOutrasInfosAberto)

const opcoesItensPorPagina = ref(10)
const opcoesPaginaAtual = ref(1)
const opcoesUltimaPagina = ref(1)
const opcoesTotalItens = ref(1)
const opcoesBuscar = ref('')
const opcoesOrderBy = ref({orderBy: "descricao", tipoOrderBy: 'ASC'})

const textoBotao = computed(() => {
    return window.document.documentElement.clientWidth < 768 ? '+' : 'Adicionar Informações'
})

const excluirOpcao = async (opcao: {id: number, descricao: string, dados: string}) => {
    const deletar = await outrasInfosStore.fetchDeletarOutrasInfos(opcao.id);

    if(deletar) {
        alertStore.mostrarAlerta('success', "Item excluido com sucesso!")
        await buscarOutrasInformacoes()
    } else {
        alertStore.mostrarAlerta('error', "Erro ao tentar excluir!")
    }
}

const buscarOutrasInformacoes = async () => {
    await outrasInfosStore.fetchOutrasInfos({
        buscar:  opcoesBuscar.value,
        itensPorPagina: opcoesItensPorPagina.value,
        pagina: opcoesPaginaAtual.value,
        ordenacao: opcoesOrderBy.value.orderBy,
        tipoOrdenacao: opcoesOrderBy.value.tipoOrderBy
    }, props.id_funcionario).then(() => {
        const outrasInfosLocal = outrasInfosStore.getOutrasInfosPaginacao

        opcoesItensPorPagina.value = outrasInfosLocal.itensPorPagina
        opcoesPaginaAtual.value = outrasInfosLocal.paginaAtual
        opcoesUltimaPagina.value = outrasInfosLocal.totalPaginas
        opcoesTotalItens.value = outrasInfosLocal.totalItens

    })
}

watch(
    () => outrasInfosStore.getOutrasInfos, async () => {
        await buscarOutrasInformacoes()
    }
)

watch([opcoesItensPorPagina, opcoesPaginaAtual, opcoesBuscar, opcoesOrderBy], async () => {
    await buscarOutrasInformacoes()
})

onMounted(async () => {
    const outrasInfosLocal = outrasInfosStore.getOutrasInfosPaginacao

    if(
        (!outrasInfosLocal.items || !outrasInfosLocal.items.length) && 
        outrasInfosLocal.paginaAtual !== 1) {
        await buscarOutrasInformacoes()
    }
})

</script>