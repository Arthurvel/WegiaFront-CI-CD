<template>

  <section class="saude-ficha-medica">

    <ListaDeDados
      :titulo="titulo"
      class="lista-saude-ficha-medica"
    >

      <div class="botoes">
        <slot name="botoes" />
      </div>

      <div class="filtros">

        <slot name="filtro" />

        <div class="filtro-busca">
            <InputText
                v-model="buscar"
                placeholder="Search"
            />
            <Butao texto="Filtrar" @click-botao="buscarDados" />
        </div>
      </div>

      <loading v-if="isLoading" />

      <tabela
        v-else
        :cabecalhos="cabecalhos"
        :acao="acao"
        :linhas="linhas"
        :orderBy="orderBy"
        :tipoOrderBy="tipoOrderBy"
        @atualizar-orderBy="atualizarOrderBy"
        @editar="(linha: any) => emit('editar', linha)"
        @baixar="(linha: any) => emit('baixar', linha)"
        @excluir="(linha: any) => emit('excluir', linha)"
      />


      <div class="paginacao">
          <p>{{ paginacaoTexto }}</p>

          <div class="paginador">
              <Paginador
                  :paginaAtual="paginaAtual"
                  :ultimaPagina="paginacao.totalPaginas"
                  @atualizar-pagina="atualizarPaginaAtual"
              />
          </div>

          <div class="select-itens">
              <InputSelect
                  @select-change="buscarDados"
                  v-model="itensPorPagina"
                  :opcoes="opcoes"
              />
              <span>Itens Por Página</span>
          </div>
      </div>


    </ListaDeDados>

  </section>

</template>

<script setup lang="ts">

  const props = withDefaults(defineProps<{
    titulo: string
    paginacao: PaginacaoInterface
    opcoes?: { texto: string, value: any }[]
    cabecalhos: { nome: string, chave: string, ordenavel: boolean }[]
    linhas: any[]
    acao?: string[]
    orderByStart?: string
    tipoOrderByStart?: 'asc' | 'desc' | 'ASC' | 'DESC'
    isLoading: boolean
    atualizacao: number
  }>(), {
    acao: () => [],
    opcoes: () => [
      { texto: '10', value: 10 },
      { texto: '25', value: 25 },
      { texto: '50', value: 50 },
      { texto: '100', value: 100 }
    ]
  })

  const emit = defineEmits(['buscar', 'editar', 'baixar', 'excluir'])

  const buscar = ref('')
  const orderBy = ref(props.orderByStart ?? '')
  const tipoOrderBy = ref(props.tipoOrderByStart ?? 'asc')
  const itensPorPagina = ref(props.paginacao.itensPorPagina ?? 10)
  const paginaAtual = ref(props.paginacao.paginaAtual ?? 1)

  const paginacaoTexto = computed(() => {
    const total = props.paginacao.totalItens || 0
    const inicio = (paginaAtual.value - 1) * itensPorPagina.value + 1
    const fim = Math.min(paginaAtual.value * itensPorPagina.value, props.paginacao.totalItens)
    return `Showing ${inicio} to ${fim} of ${total} entries`
  })

  const atualizarOrderBy = async (value: { orderBy: string, tipoOrderBy: 'asc' | 'desc' | 'ASC' | 'DESC' }) => {
    orderBy.value = value.orderBy
    tipoOrderBy.value = value.tipoOrderBy
    console.log(orderBy.value, tipoOrderBy.value)
    buscarDados()
  }

  const atualizarPaginaAtual = async (novaPagina: number) => {
    if (novaPagina !== paginaAtual.value) {
      paginaAtual.value = novaPagina
      buscarDados()
    }
  }

  const buscarDados = () => {
    emit('buscar', {
      buscar: buscar.value,
      pagina: paginaAtual.value,
      itensPorPagina: itensPorPagina.value,
      ordenacao: orderBy.value,
      tipoOrdenacao: tipoOrderBy.value
    })
  }

  watch(() => props.atualizacao, (newVal) => {
    buscarDados()
  })

</script>


<style lang="scss" scoped>

  .saude-ficha-medica{
    padding: 48px;

    .lista-saude-ficha-medica {

      .botoes {
        margin-bottom: 16px;
        display: flex;
        gap: 8px;
      }

      .filtros {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;

      .filtro-busca {
        align-items: center;
        display: flex;
        gap: 8px;
        margin-left: auto;

        button {
          height: 48px;
          width: 90px;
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
