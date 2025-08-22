<template>

   <div class="pet-id">
        <Loading v-if="loading" class="loading" />
        <Abas v-model="abaAberta" :tabs="abas" v-else >
            <template #Pet>
                <FormsPet
                  :pet="pet"
                  @enviar-form="atualizarPetLocal"
                />
            </template>

            <template #Ficha>
              <FormsPetFichaMedica
                :ficha="pet.ficha_medica"
                :id="pet.id_pet"
                @atualizar-infos="buscarPet"
              />
            </template>
        </Abas>
    </div>

</template>

<script setup lang="ts">

import { atualizarPet } from '~/forms/pet/cadastrarPet';

const route = useRoute()
const petStore = usePetStore()

const id = Number(route.params.id)

const pet = computed(() => petStore.getPet)

const abas = ref(['Pet', 'Ficha'])
const abaAberta = ref('Pet')
const loading = ref(true)

const atualizarPetLocal = async ({formulario, imagemForm}: any) => {
  await atualizarPet(pet.value.id_pet, formulario, imagemForm)
}

const buscarPet = async () => {
  loading.value = true
  await petStore.fetchPet(id)
  loading.value = false
}

onMounted(async () => {
  await buscarPet()
})

</script>

<style scoped lang="scss">

.pet-id {
  padding: 24px;
}

</style>