<template>
  <div class="atualizar-medicamento">

      <FormsPetMedicamento
        :medicamento=medicamento
        v-if="!loading"
      />

      <Loading v-else />

  </div>
</template>

<script setup lang="ts">

const route = useRoute()
const menuSectionStore = useMenuSectionStore()
const petMedicamentoStore = usePetMedicamentoStore()

const id = Number(route.params.id)

menuSectionStore.setTitulo("Atualizar Medicamento")
menuSectionStore.setComplemento("")

const medicamento = computed(() => petMedicamentoStore.getMedicamento)

const loading = ref(true)

const buscarMedicamento = async() => {
  loading.value = true
  await petMedicamentoStore.fetchMedicamento(id)
  loading.value = false
}

buscarMedicamento()

</script>
