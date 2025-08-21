<template>

  <div v-if="!loading">
    <FormsPet
      :pet="pet"
      @enviar-form="atualizarPetLocal"
    />
  </div>


</template>

<script setup lang="ts">

import { atualizarPet } from '~/forms/pet/cadastrarPet';

const route = useRoute()
const petStore = usePetStore()

const id = Number(route.params.id)

const pet = computed(() => petStore.getPet)

const loading = ref(true)

const atualizarPetLocal = async ({formulario, imagemForm}: any) => {
  await atualizarPet(pet.value.id_pet, formulario, imagemForm)
}

onMounted(async () => {
  loading.value = true
  await petStore.fetchPet(id)
  loading.value = false
})

</script>