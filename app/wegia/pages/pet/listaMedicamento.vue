<template>
    <section class="medicamentoPet">
        
        <ListaDeDados 
            titulo="Medicamentos"
            class="lista-de-medicamento-pet"
        >
            <div class="filtros">
                <div class="filtro-busca">
                    <InputText 
                        v-model="buscar"
                        placeholder="Search" 
                    />
                    <Butao texto="Filtrar" @click-botao="buscarMedicamentosPet" />
                </div>
            </div>

            <Loading v-if="isLoading" />

            <Tabela
                v-else
                :cabecalhos="[
                    { nome: 'Nome do Medicamento', chave: 'nome' },
                    { nome: 'Aplicação', chave: 'aplicacao' },
                    { nome: 'Observações', chave: 'observacoes' },
                    { nome: 'Pet', chave: 'petAtendido.nome' },
                    { nome: 'Ação', chave: 'acao' }
                ]"
                :acao="['editar', 'deletar']" 
                :linhas="medicamentosPetFormatados"
                :orderBy="orderBy"
                :tipoOrderBy="tipoOrderBy"
                @atualizar-orderBy="atualizarOrderBy"
            />

            <div class="paginacao">
                <p>{{ paginacaoTexto }}</p>

                <div class="paginador">
                    <Paginador 
                        :paginaAtual="paginaAtual"
                        :ultimaPagina="ultimaPagina"
                        @atualizar-pagina="atualizarPaginaAtual"
                    />
                </div>

                <div class="select-itens">
                    <InputSelect 
                        @select-change="buscarMedicamentosPet"
                        v-model="itensPorPagina"
                        :opcoes="[
                            {texto: '10', value: 10},
                            {texto: '25', value: 25},
                            {texto: '50', value: 50},
                            {texto: '100', value: 100},
                        ]"
                    />
                    <span>Itens Por Página</span>
                </div>
            </div>
        </ListaDeDados>

    </section>
</template>

<script setup lang="ts">
import { onMounted, ref, computed, watch } from 'vue';
import { useMedicamentoPetStore } from '~/stores/medicamentoPet';
import { useSituacaoStore } from '~/stores/situacaoStore';

const router = useRouter();
const medicamentoPetStore = useMedicamentoPetStore();
const menuSectionStore = useSituacaoStore();

const itensPorPagina = ref(10);
const paginaAtual = ref(1);
const ultimaPagina = ref(1);
const totalItens = ref(0);
const buscar = ref('');
const orderBy = ref('');
const tipoOrderBy = ref('');
const isLoading = ref(true);

menuSectionStore.setTitulo("Medicamentos");
menuSectionStore.setComplemento("Gerencie seus medicamentos cadastrados");

const medicamentosPetFormatados = computed(() => {
    const paginacao = medicamentoPetStore.getMedicamentoPetPaginacao;
    if (!paginacao?.items?.length || isLoading.value) return [];

    return paginacao.items.map(medicamento => ({
        ...medicamento,
        nome: medicamento.nome,
        aplicacao: medicamento.aplicacao,
        observacoes: medicamento.observacoes || '-',
        petAtendido: medicamento.petAtendido?.nome || '-'
    }));
});

const buscarMedicamentosPet = async () => {
    isLoading.value = true;
    try {
        await medicamentoPetStore.fetchMedicamentosPet({
            buscar: buscar.value,
            itensPorPagina: itensPorPagina.value,
            pagina: paginaAtual.value,
            ordenacao: orderBy.value,
            tipoOrdenacao: tipoOrderBy.value
        });

        const paginacao = medicamentoPetStore.getMedicamentoPetPaginacao;
        atualizarPaginadorCompleto(paginacao);
    } catch (error) {
        console.error(error);
    } finally {
        isLoading.value = false;
    }
};

const atualizarPaginadorCompleto = (paginacao: any) => {
    paginaAtual.value = paginacao.paginaAtual || 1;
    itensPorPagina.value = paginacao.itensPorPagina || 10;
    ultimaPagina.value = paginacao.totalPaginas || 1;
    totalItens.value = paginacao.totalItens || 0;
};

const paginacaoTexto = computed(() => {
    const total = totalItens.value || 0;
    const inicio = (paginaAtual.value - 1) * itensPorPagina.value + 1;
    const fim = Math.min(paginaAtual.value * itensPorPagina.value, total);
    return `Showing ${inicio} to ${fim} of ${total} entries`;
});

const atualizarOrderBy = async (value: { orderBy: string, tipoOrderBy: string }) => {
    orderBy.value = value.orderBy;
    tipoOrderBy.value = value.tipoOrderBy;
    await buscarMedicamentosPet();
};

const atualizarPaginaAtual = async (novaPagina: number) => {
    if (novaPagina !== paginaAtual.value) {
        paginaAtual.value = novaPagina;
        await buscarMedicamentosPet();
    }
};

onMounted(async () => {
    await buscarMedicamentosPet();
});
</script>

<style scoped lang="scss">
.medicamentoPet {
    padding: 48px;

    .lista-de-medicamento-pet {

        .filtros {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;

            .filtro-busca {
                align-items: center;
                display: flex;
                gap: 8px;

                button {
                    width: 90px;
                    height: 48px;
                }
            }

            .input {
                margin-bottom: 0px;
            }

            .input-select {
                margin-bottom: 0px;
            }

            input {
                width: 25%;
            }
        }

        .paginacao {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            margin-top: 24px;

            .paginador {
                margin: 0 auto;
            }

            .select-itens {
                justify-self: end;
            }
        }
    }
}
</style>
