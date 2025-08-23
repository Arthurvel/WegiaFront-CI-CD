<template>
    <div class="cadastrar-pet">

        <FormsPet
            @enviar-form="cadastrar"
        />

    </div>
</template>

<script setup lang="ts">

import { enviarCadastroPet } from '~/forms/pet/cadastrarPet';

const menuSectionStore = useMenuSectionStore()

menuSectionStore.setTitulo("Cadastrar Pet")
menuSectionStore.setComplemento("Digite o identificador do pet")

const cadastrar = async ({ formulario, imagemForm } : any) => {
    await enviarCadastroPet(formulario, imagemForm)
}

</script>
