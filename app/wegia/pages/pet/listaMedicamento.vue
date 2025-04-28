<template>
    <section class="fichaPet">
        
        <ListaDeDados 
            titulo="Medicamentos"
            class="lista-de-ficha-pet"
        >
            <div class="filtros">
                <div class="filtro-busca">
                    <InputText 
                        v-model="buscar"
                        placeholder="Search" 
                    />
                    <Butao texto="Filtrar" @click-botao="buscarMedicamentoPets" />
                </div>
            </div>

            <Loading v-if="isLoading" />

            <Tabela
                v-else
                :cabecalhos="[
                    { nome: 'Data', chave: 'data' },
                    { nome: 'Nome do Medicamento', chave: 'nome' },
                    { nome: 'Dosagem', chave: 'dosagem' },
                    { nome: 'Frequência', chave: 'frequencia' },
                    { nome: 'Observações', chave: 'observacoes' },
                    { nome: 'Ação', chave: 'acao' }
                ]"
                :acao="['editar', 'deletar']" 
                :linhas="medicamentosPets"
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
                        @select-change="buscarMedicamentoPets"
                        v-model="itensPorPagina"
                        :opcoes="[
                            { texto: '10', value: 10 },
                            { texto: '25', value: 25 },
                            { texto: '50', value: 50 },
                            { texto: '100', value: 100 }
                        ]"
                    />
                    <span>Itens Por Página</span>
                </div>
            </div>
        </ListaDeDados>

    </section>
</template>

<script setup lang="ts">
import { onMounted, ref, computed, watch } from 'vue'
import type { MedicamentoPetInterface } from '~/interface/Pet/MedicamentoPetInterface'

const router = useRouter()
const menuSectionStore = useMenuSectionStore()
const fichaMedicaStore = useFichaMedicaStore()
const situacaoStore = useSituacaoStore()

const itensPorPagina = ref(10)
const situacao = ref(1)
const paginaAtual = ref(1)
const ultimaPagina = ref(1)
const totalItens = ref(0)
const buscar = ref('')
const orderBy = ref('')
const tipoOrderBy = ref('')
const isLoading = ref(true)

interface Medicamento {
  nome: string
  aplicacao: string
  observacoes: string
}

const situacoes = computed(() => situacaoStore.getSituacaoParaSelect)

const pets = computed(() => {
  const p = fichaMedicaStore.getPetPaginacao

  if (!p?.items?.length || isLoading.value) return []

  return p.items.map(pet => ({
    id_pet: pet.id_pet,
    nome: pet.nome,
    cor: pet.cor,
    raca: pet.raca
  }))
})

menuSectionStore.setTitulo("Medicamentos")
menuSectionStore.setComplemento("Gerencie os medicamentos dos seus pets")

onMounted(async () => {
  await buscarMedicamentoPets()
  await situacaoStore.fetchSituacao()
})

const atualizarPaginadorCompleto = (p: MedicamentoPetInterface) => {
  paginaAtual.value = p.paginaAtual
  itensPorPagina.value = p.itensPorPagina
  ultimaPagina.value = p.totalPaginas
  totalItens.value = p.totalItens
}

const props = defineProps<{
  idPet: number
}>()

const medicamentos = ref<Medicamento[]>([])

const medicamentosPets = computed(() => {
  return medicamentos.value.map(medicamento => ({
    ...medicamento,
    nome: medicamento.nome || '-',
    dosagem: medicamento.aplicacao || '-',
    observacoes: medicamento.observacoes || '-'
  }))
})

const buscarMedicamentoPets = async () => {
  isLoading.value = true

  await fichaMedicaStore.fetchMedicamentosPetsComPaginacao({
    id_situacao: situacao.value,
    buscar: buscar.value,
    itensPorPagina: itensPorPagina.value,
    pagina: paginaAtual.value,
    ordenacao: orderBy.value,
    tipoOrdenacao: tipoOrderBy.value,
    idPet: props.idPet
  }).then(response => {
    const p = fichaMedicaStore.getPetPaginacao
    atualizarPaginadorCompleto(p)
    isLoading.value = false
    medicamentos.value = response.items || []
  }).catch(error => {
    isLoading.value = false
  })
}

const paginacaoTexto = computed(() => {
  const total = totalItens.value || 0
  const inicio = (paginaAtual.value - 1) * itensPorPagina.value + 1
  const fim = Math.min(paginaAtual.value * itensPorPagina.value, total)
  return `Showing ${inicio} to ${fim} of ${total} entries`
})

const atualizarOrderBy = async (value: { orderBy: string, tipoOrderBy: string }) => {
  orderBy.value = value.orderBy
  tipoOrderBy.value = value.tipoOrderBy
  await buscarMedicamentoPets()
}

const atualizarPaginaAtual = async (novaPagina: number) => {
  if (novaPagina !== paginaAtual.value) {
    paginaAtual.value = novaPagina
    await buscarMedicamentoPets()
  }
}

onMounted(() => {
  if (props.idPet) buscarMedicamentoPets()
})

watch(() => props.idPet, async (novoId, antigoId) => {
  if (novoId && novoId !== antigoId) await buscarMedicamentoPets()
})
</script>

<style scoped lang="scss">
.fichaPet {
  padding: 48px;

  .lista-de-ficha-pet {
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

      .input, .input-select {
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
