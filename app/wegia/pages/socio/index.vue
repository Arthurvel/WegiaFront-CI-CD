<template>
  <section class="tabela-socio">
    <tabela-schema
      titulo="Tag"
      :isLoading="isLoading"
      :paginacao="socios"
      :linhas="socios?.items ?? []"
      :cabecalhos="[
          { nome: 'Nome', chave: 'nome', ordenavel: true },
          { nome: 'Email', chave: 'email', ordenavel: true },
          { nome: 'Telefone', chave: 'telefone', ordenavel: false },
          { nome: 'Endereco', chave: 'endereco', ordenavel: false },
          { nome: 'CPF/CNPJ', chave: 'cpf', ordenavel: true },
          { nome: 'Ações', chave: 'acao', ordenavel: false }
      ]"
      :acao="acoes"
      :atualizacao="atualizarPagina"
      @buscar="buscarSocios"
      @editar="toggleEditar"
    >
      <template #botoes>
        <butao
          v-if="pessoaStore.possuiPermissao(Permissao.CRIAR_GATEWAY_DE_CONTRIBUICAO)"
          class="cadastrar-socio"
          texto="Cadastrar Socio"
          @click-botao="toggleAbrirModal"
        />
      </template>

    </tabela-schema>

  </section>

  <modal-cadastrar-socio
    v-if="abrirModal"
    @fechar-modal="toggleAbrirModal"
    @buscar="atualizarPagina++"
  />

  <modal-atualizar-socio
    v-if="socioEditar"
    :socio="socioEditar"
    @fechar-modal="toggleEditar"
    @buscar="atualizarPagina++"
  />

</template>

<script setup lang="ts">

//definePageMeta({
//  middleware: ['permissao'],
//  permission: Permissao.VISUALIZAR_GATEWAY_DE_CONTRIBUICAO
//})

const pessoaStore = usePessoaStore()
const socioStore = useSocioStore()

const isLoading = ref(true)
const atualizarPagina = ref(1)
const socioEditar = ref<SocioInterface | null>(null)
const abrirModal = ref(false)

const socios = computed(() => {
  const s = socioStore?.getSocios ?? {}

  const items = s.items?.map((item) => {
    return {
      ...item,
      nome: item.pessoa.nome,
      cpf: item.pessoa.cpf,
      telefone: item.pessoa.telefone,
      endereco: item.pessoa.logradouro
    }
  })

  return {
    ...s,
    items: items
  }
})

const acoes = computed(() => {
  const a = []

  if(pessoaStore.possuiPermissao(Permissao.ATUALIZAR_GATEWAY_DE_CONTRIBUICAO)) a.push('editar')

  return a
})

const toggleEditar = (linha: SocioInterface | null) => { socioEditar.value = linha }

const toggleAbrirModal = () => { abrirModal.value = !abrirModal.value }

const buscarSocios = async (params: Partial<PaginacaoDefaultParamsInterface> = {}) => {
  const paramsLocal: Partial<PaginacaoDefaultParamsInterface> = {}

  if(params.itensPorPagina) paramsLocal.itensPorPagina       = String(params.itensPorPagina)
  if(params.pagina) paramsLocal.pagina                       = String(params.pagina)
  if(params.buscar?.length) paramsLocal.buscar               = params.buscar
  if(params.ordenacao?.length) paramsLocal.ordenacao         = params.ordenacao
  if(params.tipoOrdenacao?.length) paramsLocal.tipoOrdenacao = params.tipoOrdenacao

  isLoading.value = true
  await socioStore.fetchSocios(paramsLocal)
  isLoading.value = false
}

onMounted(async () => {
  const sociosLocal = socioStore.getSocios
  if(
    !sociosLocal.items ||
    sociosLocal?.items?.length == 0
  ) await buscarSocios()

  isLoading.value = false
})

</script>

<style lang="scss" scoped>

.tabela-socio {
  .cadastrar-socio {
    height: 40px;
    width: 200px;
  }
}

</style>