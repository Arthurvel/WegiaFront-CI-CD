<template>
  <section class="tabela-gateway">
    <tabela-schema
      titulo="Gateway"
      :isLoading="isLoading"
      :paginacao="gateways"
      :linhas="gateways?.items ?? []"
      :cabecalhos="[
          { nome: 'Plataforma', chave: 'plataforma', ordenavel: true },
          { nome: 'EndPoint', chave: 'endPoint', ordenavel: false },
          { nome: 'Token', chave: 'token', ordenavel: false },
          { nome: 'Status', chave: 'status_descricao', ordenavel: false },
          { nome: 'Ações', chave: 'acao', ordenavel: false },
      ]"
      :acao="acoes"
      :atualizacao="atualizarPagina"
      @buscar="buscarGateways"
      @editar="toggleAbrirModal"
    >
      <template #botoes>
        <butao
          v-if="pessoaStore.possuiPermissao(Permissao.CRIAR_GATEWAY_DE_CONTRIBUICAO)"
          class="cadastrar-gateway"
          texto="Cadastrar Gateway"
          @click-botao="toggleAbrirModal"
        />
      </template>

    </tabela-schema>

    <modal-cadastrar-contribuicao-gateway
      v-if="abrirModal"
      :titulo="gatewayEditar ? 'Editar Gateway' : 'Cadastrar Gateway'"
      :gateway="gatewayEditar"
      @buscar="atualizarPagina++"
      @fechar-modal="toggleAbrirModal"
    />
  </section>

</template>

<script setup lang="ts">

definePageMeta({
  middleware: ['permissao'],
  permission: Permissao.VISUALIZAR_GATEWAY_DE_CONTRIBUICAO
})

const pessoaStore = usePessoaStore()
const contribuicaoGatewayStore = useContribuicaoGatewayStore()

const isLoading = ref(true)
const atualizarPagina = ref(1)
const gatewayEditar = ref<ContribuicaoGatewayInterface | null>(null)
const abrirModal = ref(false)

const gateways = computed(() => {
  const data = contribuicaoGatewayStore?.getGateways ?? {}
  const items = data.items?.map(item => ({
    ...item,
    status_descricao: item.status ? 'Ativado' : 'Desativado'
  })) ?? []

  return {
    ...data,
    items
  }
})

const acoes = computed(() => {
  const a = []

  if(pessoaStore.possuiPermissao(Permissao.ATUALIZAR_GATEWAY_DE_CONTRIBUICAO)) a.push('editar')

  return a
})

const toggleAbrirModal = (linha: ContribuicaoGatewayInterface | null = null) => {
  abrirModal.value = !abrirModal.value
  gatewayEditar.value = linha
}

const buscarGateways = async (params: Partial<PaginacaoDefaultParamsInterface> = {}) => {
  const paramsLocal: Partial<PaginacaoDefaultParamsInterface> = {}

  if(params.itensPorPagina) paramsLocal.itensPorPagina       = String(params.itensPorPagina)
  if(params.pagina) paramsLocal.pagina                       = String(params.pagina)
  if(params.buscar?.length) paramsLocal.buscar               = params.buscar
  if(params.ordenacao?.length) paramsLocal.ordenacao         = params.ordenacao
  if(params.tipoOrdenacao?.length) paramsLocal.tipoOrdenacao = params.tipoOrdenacao

  isLoading.value = true
  await contribuicaoGatewayStore.fetchGateways(paramsLocal)
  isLoading.value = false
}

onMounted(async () => {
  const gatewaysLocal = contribuicaoGatewayStore.getGateways
  if(
    !gatewaysLocal.items ||
    gatewaysLocal?.items?.length == 0
  ) await buscarGateways()

  isLoading.value = false
})

</script>

<style lang="scss" scoped>

.tabela-gateway {
  .cadastrar-gateway {
    height: 40px;
    width: 200px;
  }
}

</style>