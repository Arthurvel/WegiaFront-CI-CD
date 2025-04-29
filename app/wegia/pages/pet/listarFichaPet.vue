<template>
    <section class="fichaPet">
        
        <ListaDeDados 
            titulo="Pets"
            class="lista-de-ficha-pet"
        >
            <div class="filtros">
                

                <div class="filtro-busca">
                    <InputText 
                        v-model="buscar"
                        placeholder="Search" 
                    />
                    <Butao texto="Filtrar" @click-botao="buscarFichaPets" />
                </div>
            </div>

            <Loading v-if="isLoading" />

            <Tabela
                v-else
                :cabecalhos="[
                { nome: 'Data', chave: 'data' },
                { nome: 'Castrado?', chave: 'castrado' },
                { nome: 'Vermifugado?', chave: 'vermifugado' },
                { nome: 'Vacinado?', chave: 'vacinado' },
                { nome: 'Observações', chave: 'observacoes' },
                {nome: 'Ação', chave: 'acao'}
                    ]"
                :acao="['editar', 'deletar']" 
                :linhas="fichasPets"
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
                        @select-change="buscarFichaPets"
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
  const router = useRouter();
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

  import { onMounted, ref, computed, watch } from 'vue'
import type { PetInterface } from '~/interface/Pet/petInterface';
  
  interface Ficha {
    data: string
    castrado: boolean
    vermifugado: boolean
    vacinado: boolean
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

menuSectionStore.setTitulo("FichaPets")
menuSectionStore.setComplemento("Gerencie seus pets cadastrados")

onMounted(async () => {
    await buscarFichaPets()
    await situacaoStore.fetchSituacao()
})

  const atualizarPaginadorCompleto = (p: PetInterface) => {
    paginaAtual.value = p.paginaAtual
    itensPorPagina.value = p.itensPorPagina
    ultimaPagina.value = p.totalPaginas
    totalItens.value = p.totalItens
}

  
  const props = defineProps<{
    idPet: number
  }>()
  
  const fichas = ref<Ficha[]>([])
  
  const fichasPets = computed(() => {
    return fichas.value.map(ficha => ({
      ...ficha,
      data: new Date(ficha.data).toLocaleDateString(),
      castrado: ficha.castrado ? 'Sim' : 'Não',
      vermifugado: ficha.vermifugado ? 'Sim' : 'Não',
      vacinado: ficha.vacinado ? 'Sim' : 'Não',
      observacoes: ficha.observacoes || '-'
    }))
  })
  
  const buscarFichaPets = async () => {
    isLoading.value = true

    await fichaMedicaStore.fetchFichasMedicasComPaginacao({
        id_situacao: situacao.value,
        buscar: buscar.value,
        itensPorPagina: itensPorPagina.value,
        pagina: paginaAtual.value,
        ordenacao: orderBy.value,
        tipoOrdenacao: tipoOrderBy.value
    }).then(response => {
        const p = fichaMedicaStore.getPetPaginacao
        atualizarPaginadorCompleto(p)
        isLoading.value = false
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

const atualizarOrderBy = async (value : {orderBy: string, tipoOrderBy: string}) => {
    orderBy.value = value.orderBy
    tipoOrderBy.value = value.tipoOrderBy
    await buscarFichaPets()
}

const atualizarPaginaAtual = async (novaPagina: number) => {
    if (novaPagina !== paginaAtual.value) {
        paginaAtual.value = novaPagina
        await buscarFichaPets()
    }
}

  
  onMounted(() => {
    if (props.idPet) buscarFichaPets()
  })
  
  watch(() => props.idPet, async (novoId, antigoId) => {
    if (novoId && novoId !== antigoId) await buscarFichaPets()
  })
  </script>
  
<style scoped lang="scss">

.pet {
    padding: 48px;

    .lista-de-pet {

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