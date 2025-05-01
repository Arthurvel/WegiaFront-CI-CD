<template>

<SectionTabelaFiltroPaginacao 
    :cabecalhos="[
        { nome: 'Nome', chave: 'nome' },
        { nome: 'Parentesco', chave: 'parentesco' },
        { nome: 'Ação', chave: 'acao' }
    ]" 
    :linhas="dependentes"
    :acao="['deletar']"
    :orderBy="orderBy"
    :buscar="buscar"
    :itensPorPagina="itensPorPagina"
    :paginaAtual="paginaAtual"
    :ultimaPagina="ultimaPagina"
    :totalItens="totalItens"
    :textoBotao="textoBotao"
    @click-botao="dependenteStore.setModal"
    @excluir="excluir"
    @update:pagina-atual="paginaAtual = $event"
    @update:buscar="buscar = $event"
    @update:itens-por-pagina="itensPorPagina = $event"
    @update:order-by="orderBy = $event"
/>

<ModalCadastrarPessoaDependente
    @fechar-modal="fecharModal"
    :id_pessoa="pessoa.id_pessoa"
    v-if="modal"
/>

</template>

<script setup lang="ts">

import type { PessoaInterface } from '~/interface/Pessoa/PessoaInterface';

const props = defineProps({
    id_funcionario: {
        type: Number,
        required: true
    },
    pessoa: {
        type: Object as () => PessoaInterface,
        required: true
    }
})

const alertStore = useAlertStore()
const dependenteStore = usePessoaDependenteStore()

const dependentes = computed(() =>  {
    const items = dependenteStore.getDependentes.items

    if(!items) return []

    return items.map(d => {
        return {
            id_dependente: d.id_dependente,
            nome: d.dependente?.nome,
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
    await dependenteStore.fetchDependentes(props.pessoa.id_pessoa, {
        buscar:  buscar.value,
        itensPorPagina: itensPorPagina.value,
        pagina: paginaAtual.value,
        ordenacao: orderBy.value.orderBy,
        tipoOrdenacao: orderBy.value.tipoOrderBy,
        with: 'dependente'
    }).then(() => {
        const depLocal = dependenteStore.getDependentes

        itensPorPagina.value = depLocal.itensPorPagina
        paginaAtual.value = depLocal.paginaAtual
        ultimaPagina.value = depLocal.totalPaginas
        totalItens.value = depLocal.totalItens
    })
}

const fecharModal = async () => {
    await buscarDependentes()
    dependenteStore.setModal()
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