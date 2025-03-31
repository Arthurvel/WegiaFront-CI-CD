<template>
    <div class="funcionario-id">
        <InputFileComVisualizacao />

        <div class="formularios">
            <Loading v-if="isLoading" class="loading" />
            <Abas :tabs="abas" v-else >
                <template #0>
                    <FormsEditarBlock 
                        :formulario="primeiroForm"
                        @enviarFormulario="enviarPrimeiroFormulario"
                    />
                </template>
                <template #1>
                    <FormsEditarBlock 
                        :formulario="segundoForm"
                        @enviarFormulario="enviarSegundoFormulario"
                    />
                </template>
                <template #2>
                    <FormsEditarBlock 
                        :formulario="terceiroForm"
                        @enviarFormulario="enviarTerceiroFormulario"
                    />
                </template>
                <template #3>
                    <Arquivos 
                        :id_funcionario="id_funcionario"
                    />
                </template>
                <template #4>
                    <div class="outros">
                        <FormsEditarBlock 
                            :formulario="outrosForm"
                            @enviarFormulario="enviarOutrosFormulario"
                        />
    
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
                            textoBotao="Adicionar Informações"
                            @click-botao="funcionarioStore.setModalOutrasInfosAberto"
                            @excluir="excluirOpcao"
                            @update:pagina-atual="opcoesPaginaAtual = $event"
                            @update:buscar="opcoesBuscar = $event"
                            @update:itens-por-pagina="opcoesItensPorPagina = $event"
                            @update:order-by="opcoesOrderBy = $event"
                        />
                    </div>
                </template>
                <template #5>
                    <div class="remuneracao">
                        <h2>Remuneração</h2>

                        <p>Remuneração: R$ 1234</p>
                        
                        <TabelaFuncionarioRemuneracao :id_funcionario="id_funcionario" />
                    </div>
                </template>
                <template #6>
                    <FormsFuncionarioCargaHoraria :id_funcionario="id_funcionario" />
                </template>

                <template #7>
                    <TabelaFuncionarioDependente :id_funcionario="id_funcionario" />
                </template>
            </Abas>
        </div>
    </div>

    <ModalCadastrarSituacao v-if="modalSituacaoAberto" />
    <ModalCadastrarCargo v-if="modalCargoAberto" />
    <ModalCadastrarOutraInformacao v-if="modalOutraInformacao" />
</template>

<script setup lang="ts">

import Arquivos from '~/components/Tabela/Funcionario/Arquivos.vue';
import { documentacao, enviarDocumentacao } from '~/forms/Funcionario/documentacao';
import { endereco, enviarEndereco } from '~/forms/Funcionario/Endereco';
import { enviarInformacoesPessoais, informacoesPessoais } from '~/forms/Funcionario/informacoes_pessoais';
import { enviarOutros, outros } from '~/forms/Funcionario/outros';

const router = useRouter();
const menuSectionStore = useMenuSectionStore()
const funcionarioStore = useFuncionarioStore()
const alertStore = useAlertStore()
const cepStore = useCepStore()
const situacaoStore = useSituacaoStore()
const cargoStore = useCargoStore()

const id_funcionario: number = Number(router.currentRoute.value.params.id);

const funcionario = computed(() => funcionarioStore.getFuncionario)
const outrasInfos = computed(() => {
    const items = funcionarioStore.getOutrasInfosPaginacao.items

    if (!items) return {}

    return items.map(f => {
        return {
            id: f.idfunncionario_outrasinfo,
            descricao: f.lista_info.descricao,
            dado: f.dado
        }
    })
})
const modalSituacaoAberto = computed(() => situacaoStore.getModalAberto)
const modalCargoAberto = computed(() => cargoStore.getModalAberto)
const modalOutraInformacao = computed(() => funcionarioStore.getModalOutrasInfosAberto)

menuSectionStore.setTitulo("Perfil")
menuSectionStore.setComplemento("Página / Perfil")

const abas = ref([
    'Informações Pessoais', 'Endereço', 'Documentação', 
    'Arquivos', 'Outros', 'Remuneração', 
    'Carga Horária', 'Dependentes'
])

const primeiroForm = reactive(informacoesPessoais)
const segundoForm = reactive(endereco)
const terceiroForm = reactive(documentacao)
const outrosForm = reactive(outros)

const isLoading = ref(true)

const opcoesItensPorPagina = ref(10)
const opcoesPaginaAtual = ref(1)
const opcoesUltimaPagina = ref(1)
const opcoesTotalItens = ref(1)
const opcoesBuscar = ref('')
const opcoesOrderBy = ref({orderBy: "descricao", tipoOrderBy: 'ASC'})

const excluirOpcao = async (opcao: {id: number, descricao: string, dados: string}) => {
    const deletar = await funcionarioStore.fetchDeletarOutrasInfos(opcao.id);

    if(deletar) {
        alertStore.mostrarAlerta('success', "Item excluido com sucesso!")
        await buscarOutrasInformacoes()
    } else {
        alertStore.mostrarAlerta('error', "Erro ao tentar excluir!")
    }
}

const enviarPrimeiroFormulario = () => {
    enviarInformacoesPessoais(primeiroForm, funcionario.value.pessoa.id_pessoa)
}

const enviarSegundoFormulario = () => {
    enviarEndereco(segundoForm, funcionario.value.pessoa.id_pessoa)
}

const enviarTerceiroFormulario = () => {
    enviarDocumentacao(terceiroForm, funcionario.value.pessoa.id_pessoa)
}

const enviarOutrosFormulario = () => {
    enviarOutros(outrosForm, funcionario.value.id_funcionario)
}

const buscarFuncionarios = async () => {
    const funcionario = funcionarioStore.getFuncionario
    const id: number = Number(router.currentRoute.value.params.id);
    if(!funcionario || funcionario.id_funcionario !== id) {
        await funcionarioStore.fetchFuncionario(id)
    }

    preencherFormulario(funcionarioStore.getFuncionario.pessoa, primeiroForm)
    preencherFormulario(funcionarioStore.getFuncionario.pessoa, segundoForm)
    preencherFormulario(funcionarioStore.getFuncionario.pessoa, terceiroForm)
    preencherFormulario(funcionarioStore.getFuncionario, outrosForm)
}

const buscarOutrasInformacoes = async () => {
    const id: number = Number(router.currentRoute.value.params.id);
    await funcionarioStore.fetchFuncionarioOutrasInfos({
        buscar:  opcoesBuscar.value,
        itensPorPagina: opcoesItensPorPagina.value,
        pagina: opcoesPaginaAtual.value,
        ordenacao: opcoesOrderBy.value.orderBy,
        tipoOrdenacao: opcoesOrderBy.value.tipoOrderBy
    }, id).then(() => {
        const outrasInfosLocal = funcionarioStore.getOutrasInfosPaginacao

        opcoesItensPorPagina.value = outrasInfosLocal.itensPorPagina
        opcoesPaginaAtual.value = outrasInfosLocal.paginaAtual
        opcoesUltimaPagina.value = outrasInfosLocal.totalPaginas
        opcoesTotalItens.value = outrasInfosLocal.totalItens

    })
}

watch(
  () => cepStore.endereco, (newValue, oldValue) => {
        if(!newValue.erro) {
            preecherFormularioComCep(newValue, segundoForm)
        }
  }
)

watch(
    () => funcionarioStore.getOutrasInfos, async () => {
        await buscarOutrasInformacoes()
    }
)

watch([opcoesItensPorPagina, opcoesPaginaAtual, opcoesBuscar, opcoesOrderBy], async () => {
    await buscarOutrasInformacoes()
})

onMounted(async () => {
    const id: number = Number(router.currentRoute.value.params.id);
    await buscarFuncionarios()
    isLoading.value = false

    await buscarOutrasInformacoes()

})

</script>

<style scoped lang="scss">

.funcionario-id {
    display: flex;
    gap: 24px;
    padding: 48px;

    .formularios {
        width: 100%;

        .loading {
            height: 100%;
        }

        .outros,
        .remuneracao {
            background-color: $color-white;
            border-bottom-right-radius: 24px;
            border-bottom-left-radius: 24px;
        }

        .remuneracao {
            h2 {
                color: $color-octonary;
                font-weight: 500;
                margin-bottom: 16px;
                padding-left: 16px;
                padding-top: 16px;
            }

            p {
                padding-left: 16px;
            }
        }
    }
}

</style>