<template>

<SectionTabelaFiltroPaginacao
    :cabecalhos="[
        { nome: 'Nome', chave: 'nome', ordenavel: true },
        { nome: 'Cpf', chave: 'cpf', ordenavel: true },
        { nome: 'Parentesco', chave: 'parentesco', ordenavel: true },
        { nome: 'Ação', chave: 'acao', ordenavel: false}
    ]"
    :linhas="dependentes"
    :acao="['deletar', 'editar']"
    :orderBy="orderBy"
    :buscar="buscar"
    :itensPorPagina="itensPorPagina"
    :paginaAtual="paginaAtual"
    :ultimaPagina="ultimaPagina"
    :totalItens="totalItens"
    :textoBotao="textoBotao"
    :botaoAparecer="pessoaStore.possuiPermissao(Permissao.CRIAR_DEPENDENTE_FUNCIONARIO)"
    @click-botao="dependenteStore.setModal"
    @excluir="excluir"
    @editar="editar"
    @update:pagina-atual="paginaAtual = $event"
    @update:buscar="buscar = $event"
    @update:itens-por-pagina="itensPorPagina = $event"
    @update:order-by="orderBy = $event"
    v-if="pessoaStore.possuiPermissao(Permissao.VISUALIZAR_DEPENDENTE_FUNCIONARIO)"
/>


<ModalCadastrarFuncionarioDependente
    @fechar-modal="dependenteStore.setModal"
    @enviado="buscarDependentes"
    :id_pessoa="id_pessoa"
    v-if="modal && pessoaStore?.getPessoa?.id_pessoa"
/>

</template>

<script setup lang="ts">

const props = defineProps({
    id_pessoa: {
        type: Number,
        required: true
    }
})

const router = useRouter();
const alertStore = useAlertStore()
const dependenteStore = useDependenteStore()
const pessoaStore = usePessoaStore()

const dependentes = computed(() =>  {
    const items = dependenteStore.getDependentes.items

    if(!items) return []

    return items.map(d => {
        return {
            id_dependente: d.id_dependente,
            nome: d.dependente?.nome,
            cpf: d.dependente?.cpf,
            parentesco: d.parentesco
        }
    })
})
const modal = computed(() => dependenteStore.getModal)

const orderBy = ref({orderBy: 'nome', tipoOrderBy: 'ASC'})
const buscar = ref('')
const itensPorPagina = ref(10)
const paginaAtual = ref(1)
const ultimaPagina = ref(1)
const totalItens = ref(10)

const textoBotao = computed(() => {
    return window.document.documentElement.clientWidth < 768 ? '+' : 'Adicionar Informações'
})


const excluir = async (dados : {id_dependente: number}) => {
    await dependenteStore.fetchDeletarDependente(dados.id_dependente).then(() => {
        alertStore.mostrarAlerta('success', "Deletado com sucesso!")
        buscarDependentes()
    }).catch(() => {
        alertStore.mostrarAlerta('error', "Erro ao deletar!")
    })
}

const buscarDependentes = async () => {
    const params: any = {}

    if(buscar.value) params.buscar = buscar.value
    if(orderBy.value.orderBy) params.ordenacao = orderBy.value.orderBy
    if(orderBy.value.tipoOrderBy) params.tipoOrdenacao = orderBy.value.tipoOrderBy
    params.pagina = paginaAtual.value
    params.itensPorPagina = itensPorPagina.value
    params.with = 'dependente'


    await dependenteStore.fetchDependentes(props.id_pessoa,  params).then(() => {
        const depLocal = dependenteStore.getDependentes

        itensPorPagina.value = depLocal.itensPorPagina
        paginaAtual.value = depLocal.paginaAtual
        ultimaPagina.value = depLocal.totalPaginas
        totalItens.value = depLocal.totalItens
    })
}

const editar = async (linha: {id_dependente: number}) => {
    router.push('/funcionario/dependente/' + linha.id_dependente)
}

watch([buscar, itensPorPagina, paginaAtual, orderBy], async () => {
    await buscarDependentes()
})

onMounted(async () => {
    if(
        !dependenteStore.getDependentes.items?.length ||
        (dependenteStore.getDependentes.items?.[0] && dependenteStore.getDependentes.items[0].id_funcionario !== props.id_funcionario)
    ) {
        await buscarDependentes()
    }
})

</script>

<style scoped lang="scss">


</style>