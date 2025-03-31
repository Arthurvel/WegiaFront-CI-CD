<template>
    <FormsEditarBlock :formulario="formulario" @enviarFormulario="enviar" >

        <template #antesFormulario>
            <div class="carga-horaria">
                <span>Carga horária diária: Sem informação</span>
                <span>Carga horária mensal: Sem informação</span>
            </div>
            
        </template>

    </FormsEditarBlock>
</template>

<script setup lang="ts">

import { cargaHorariaForm, enviarCargaHoraria } from '~/forms/Funcionario/cargaHoraria';

const props = defineProps({
    id_funcionario: {
        type: Number,
        required: true
    }
})

const cargaHorariaStore = useCargaHorariaStore()

const formulario = ref(cargaHorariaForm)

const enviar = async () => {
    await enviarCargaHoraria(formulario.value, props.id_funcionario)
}

onMounted( async () => {
    await cargaHorariaStore.fetchCargaHoraria(props.id_funcionario).then(() => {
        const cargaHorariaLocal = cargaHorariaStore.getCargaHoraria
        cargaHorariaLocal.id_tipo = cargaHorariaLocal.tipo.id_tipo
        cargaHorariaLocal.id_escala = cargaHorariaLocal.escala.id_escala
        preencherFormulario(cargaHorariaLocal, formulario.value)
    })
})


</script>

<style scoped lang="scss">

.carga-horaria {
    display: flex;
    flex-direction: column;
    margin-bottom: 24px;
}

</style>