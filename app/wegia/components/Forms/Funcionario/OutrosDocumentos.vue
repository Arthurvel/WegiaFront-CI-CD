<template>
    <FormsEditarBlock 
        :formulario="formulario"
        @enviarFormulario="enviarFormulario"
    />

    <ModalCadastrarSituacao v-if="modalSituacaoAberto" />
    <ModalCadastrarCargo v-if="modalCargoAberto" />
</template>

<script setup lang="ts">

import { enviarOutros, outros } from '~/forms/Funcionario/outros';

const props = defineProps({
    id_funcionario: Number
})

const funcionarioStore = useFuncionarioStore()
const situacaoStore = useSituacaoStore()
const cargoStore = useCargoStore()

const funcionario = computed(() => funcionarioStore.getFuncionario)

const modalSituacaoAberto = computed(() => situacaoStore.getModalAberto)
const modalCargoAberto = computed(() => cargoStore.getModalAberto)

const formulario = reactive(outros)

const enviarFormulario = () => {
    enviarOutros(formulario, funcionario.value.id_funcionario)
}

onMounted(async () => {
    const funcionarioLocal = funcionarioStore.getFuncionario
    if((!funcionarioLocal || funcionarioLocal.id_funcionario !== props.id_funcionario) && props.id_funcionario) {
        await funcionarioStore.fetchFuncionario(props.id_funcionario)
    }
    
    preencherFormulario(funcionarioStore.getFuncionario, formulario)

})

</script>