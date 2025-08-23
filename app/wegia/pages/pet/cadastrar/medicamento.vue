<template>
    <div class="cadastrar-medicamento">

        <FormsPetMedicamento/>

    </div>
</template>

<script setup lang="ts">


const menuSectionStore = useMenuSectionStore()

menuSectionStore.setTitulo("Cadastrar Medicamento")
menuSectionStore.setComplemento("")

</script>


<style lang="scss">


</style>