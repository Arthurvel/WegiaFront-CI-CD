<template>
    <div class="fichas-container" v-if="fichas.length">
      <h2 class="titulo-fichas">Fichas médicas do pet</h2>

      <Loading v-if="isLoading" />

      <Tabela
        :cabecalhos="[
          { nome: 'Data', chave: 'data' },
          { nome: 'Castrado?', chave: 'castrado' },
          { nome: 'Vermifugado?', chave: 'vermifugado' },
          { nome: 'Vacinado?', chave: 'vacinado' },
          { nome: 'Observações', chave: 'observacoes' }
        ]"
        :linhas="fichasFormatadas"
        :orderBy="''"
        :tipoOrderBy="''"
      />
    </div>
  
    <div v-else class="sem-fichas">
      <p>Nenhuma ficha médica cadastrada para este pet.</p>
    </div>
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
  
  const fichasFormatadas = computed(() => {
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