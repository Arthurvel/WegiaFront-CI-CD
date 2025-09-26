<template>

  <section class="ficha-medica-id">

    <Loading v-if="loading" />

    <Abas v-model="abaAberta" :tabs="abas" v-else >
        <template #informacoes-gerais >
            <section-pet-informacoes-gerais
              :ficha="ficha"
              @buscar-ficha="buscarFicha"
            />
        </template>

        <template #comorbidades >
            <tabela-saude-comorbidade
              :fichaId="id"
            />
        </template>

        <template #exames >
            <tabela-saude-exames
              :fichaId="id"
            />
        </template>

        <template #atendimentos>
          <tabela-saude-atendimento
            :fichaId="id"
          />
        </template>

        <template #medicamentos >
          <tabela-saude-medicacao
            :fichaId="id"
          />
        </template>

        <template #sinais-vitais >
          <tabela-saude-sinal-vital
            :fichaId="id"
          />
        </template>

        <template #intercorrencia >
          <tabela-saude-intercorrencia
            :fichaId="id"
          />
        </template>

    </Abas>

  </section>

</template>

<script setup lang="ts">

const route = useRoute()
const fichaMedicaStore = useSaudeFichaMedicaStore()

const id = Number(route.params.id)

const abas = ref(['Informações gerais', 'Comorbidades', 'Exames', 'Atendimentos', 'Medicamentos', 'Sinais Vitais', 'Intercorrencia'])
const abaAberta = ref('informacoes gerais')

const loading = ref(true)

const ficha = computed(() => fichaMedicaStore.getFichaMedica)

const buscarFicha = async () => {
  await fichaMedicaStore.fetchFichaMedicaPorId(id)
}

onMounted(async () => {
  loading.value = true
  await buscarFicha()
  loading.value = false
})

</script>

<style lang="scss" scoped>

.ficha-medica-id {
  padding: 20px;

  .abas-container {
    margin-bottom: 20px;
  }
}

</style>