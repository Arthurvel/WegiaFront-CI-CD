<template>
  <div>
    <Alert v-if="visivel" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@900&display=swap" rel="stylesheet">
</template>

<script setup>

const alertStore = useAlertStore()

const visivel = computed(() => alertStore.getVisivel)

</script>
