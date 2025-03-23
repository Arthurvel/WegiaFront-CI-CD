<template>
  <div>
    <Alert v-if="visivel" />
    <NuxtPage />
  </div>
</template>

<script setup>

const alertStore = useAlertStore()

const visivel = computed(() => alertStore.getVisivel)

</script>
