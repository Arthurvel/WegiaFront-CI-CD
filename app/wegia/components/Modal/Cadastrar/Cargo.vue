<template>
    <Modal @fechar-modal="fecharModal" >
        <p>Cadastre um novo Cargo:</p>
        <InputText v-model="cargo" />
        <div class="butoes">
            <Butao texto="Cancelar" :class="'erro'" @click-botao="fecharModal" />
            <Butao texto="Ok" @click-botao="enviar" />
        </div>
    </Modal>
</template>

<script setup lang="ts">

const store = useCargoStore()
const alertStore = useAlertStore()

const cargo = ref('')

const enviar = async () => {
    try {
        await store.fetchCadastrarCargo({cargo: cargo.value});
    
        alertStore.mostrarAlerta('success', 'Cargo cadastrado com sucesso!')
        fecharModal()
    } catch (e) {
        console.log(e)
    }
}

const fecharModal = () => {
    store.setModalAberto()
}

</script>

<style lang="scss">

.modal  {
    width: 720px;

    p {
        margin-bottom: 24px;
        font-size: 20px;
    }
    
    .butoes {
        justify-content: flex-end;
        display: flex;
        gap: 16px;
        
        button {
            width: 15%;
            height: 40px;
        }
    }

}

</style>