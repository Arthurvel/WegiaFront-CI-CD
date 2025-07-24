<template>
    <section class="fichaAdotante">
        
      <ListaDeDados 
        titulo="Adotantes"
        class="lista-de-ficha-adotante"
      >
        <div class="filtros">
          <div class="filtro-busca">
            <InputText 
              v-model="buscar"
              placeholder="Search" 
            />
            <Butao texto="Filtrar" @click-botao="buscarAdotantes" />
          </div>
        </div>
  
        <Loading v-if="isLoading" />
  
        <Tabela
          v-else
          :cabecalhos="[
            { nome: 'Nome', chave: 'nome' },
            { nome: 'Sobrenome', chave: 'sobrenome'},
            { nome: 'Telefone', chave: 'telefone'},
            { nome: 'Nascimento', chave: 'nascimento'},
            { nome: 'CPF', chave: 'cpf'},
            { nome: 'CEP', chave: 'cep'},
            { nome: 'UF', chave: 'uf'},
            { nome: 'Cidade', chave: 'cidade'},
            { nome: 'Bairro', chave: 'bairro'},
            { nome: 'Logadouro', chave: 'logadouro'},
            { nome: 'Número Residencial', chave: 'numeroResidencial'},
            { nome: 'Complemento', chave: 'complemento'},
            { nome: 'Ação', chave: 'acao' }
          ]"
          :acao="['editar', 'deletar']"
          :linhas="adotantesFormatados"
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
              @select-change="buscarAdotantes"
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
  import { useAdotanteStore } from '~/stores/adotanteStore'
  import { useMenuSectionStore } from '~/stores/menuSectionsStore'
  
  const adotanteStore = useAdotanteStore()
  const menuSectionStore = useMenuSectionStore()
  const router = useRouter()
  
  const itensPorPagina = ref(10)
  const paginaAtual = ref(1)
  const ultimaPagina = ref(1)
  const totalItens = ref(0)
  const buscar = ref('')
  const orderBy = ref('')
  const tipoOrderBy = ref('')
  const isLoading = ref(true)
  
  menuSectionStore.setTitulo("Adotantes")
  menuSectionStore.setComplemento("Gerencie os adotantes")
  
  const adotantes = ref([])
  
  const adotantesFormatados = computed(() => {
    return adotantes.value.map(adotante => ({
      ...adotante,
      nome: adotante.nome || '-'
    }))
  })
  
  onMounted(async () => {
    await buscarAdotantes()
  })
  
  const buscarAdotantes = async () => {
    isLoading.value = true
  
    try {
      const response = await adotanteStore.fetchAdotantes({
        buscar: buscar.value,
        itensPorPagina: itensPorPagina.value,
        pagina: paginaAtual.value,
        ordenacao: orderBy.value,
        tipoOrdenacao: tipoOrderBy.value
      })
  
      atualizarPaginadorCompleto(response)
      adotantes.value = response.items || []
    } catch (error) {
      console.error(error)
    } finally {
      isLoading.value = false
    }
  }
  
  const atualizarPaginadorCompleto = (paginacaoData: any) => {
    paginaAtual.value = paginacaoData.paginaAtual
    itensPorPagina.value = paginacaoData.itensPorPagina
    ultimaPagina.value = paginacaoData.totalPaginas
    totalItens.value = paginacaoData.totalItens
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
    await buscarAdotantes()
  }
  
  const atualizarPaginaAtual = async (novaPagina: number) => {
    if (novaPagina !== paginaAtual.value) {
      paginaAtual.value = novaPagina
      await buscarAdotantes()
    }
  }
  </script>
  
  <style scoped lang="scss">
  .fichaAdotante {
    padding: 48px;
  
    .lista-de-ficha-adotante {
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
  