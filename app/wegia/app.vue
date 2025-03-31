<template>
  <div>
    <Alert v-if="visivel" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>

const alertStore = useAlertStore()

const visivel = computed(() => alertStore.getVisivel)

</script>
