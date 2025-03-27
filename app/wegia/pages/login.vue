<template>
    <div class="login">
        <div class="login-text-image">
            <img src="@/assets/img/logo_wegia.png" alt="Logo Wegia">
            <div>
                <h2>CONHEÇA</h2>
                <p>O WEGIA é um software livre licenciado pela GNU/GPL v3.</p>
            </div>
            <div class="objetivo">
                <h2>OBJETIVO</h2>
                <p>Promover uma boa administração ao fornecer serviços de ajuda e controle de estoques, gerenciamento de funcionários e pessoal, visando um maior proveito de recursos.</p>
                <p>Entre com suas credenciais padrão de administrador para configurar o sistema:</p>
                <div>
                    <p>usuário: admin</p>
                    <p>senha: wegia</p>
                </div>
            </div>
        </div>
        <div class="login-box">
            <div class="login-header">
                <img src="@/assets/img/logo_wegia.png" alt="Logo Wegia">
                <div>
                    <h2>WeGIA</h2>
                    <h2>Web Gerenciador Institucional</h2>
                </div>
            </div>
            <form>
                <Input type="text" placeholder="Usuário" icon="fas fa-user" v-model="credenciais.cpf" />
                <Input type="password" placeholder="Senha" icon="fas fa-lock" v-model="credenciais.senha" />
                <Butao texto="Entrar" @click-botao="enviarFormulario"/>
            </form>        
        </div>
    </div>
</template>

<script setup lang="ts">

import { useAuthStore } from '~/stores/authStore';

definePageMeta({
  layout: false
});

const authStore = useAuthStore()
const credenciais = reactive({
    cpf: '',
    senha: ''
})

const enviarFormulario = () => {
    authStore.fetchLogin(credenciais)
}


</script>

<style scoped lang="scss">

.login {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    height: 100vh;

    @include md {
        align-items: initial;
        display: grid;
        grid-template-columns: 1fr 1fr;
        justify-content: inherit;
    }

    .login-text-image {
        display: none;
        position: relative;
        background-color: rgba(0, 0, 0, 0.672);
        padding: 48px 96px;

        @include md {
            display: block;
        }

        &::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-image: url('@/assets/img/background-wegia.jpg');
            background-repeat: no-repeat;
            background-size: cover;
            background-position: center;
            opacity: 0.5; 
            z-index: -1; 
        }

        img {
            margin: auto;
            width: 50%;
        }

        div > h2 {
            color: $color-tertiary;
            font-family: $font-tertiary;
            font-size: 32px;
            margin: 20px 0;
        }

        div > p {
            color: $color-tertiary;
            font-family: $font-tertiary;  
        }

        .objetivo {
            display: flex;
            flex-direction: column;
            gap: 24px;
        }
    }

    .login-box {
        background-color: $color-secondary;
        border-radius: 24px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        height: 360px;
        margin: auto;
        padding: 24px;
        width: 360px;

        .login-header {
            display: flex;
            align-items: center;
            
            img {
                height: 70px;
                margin-right: 24px;
                width: 120px;
            }

            h2 {
                font-size: 20px;
            }
        }

        form {
            display: flex;
            flex-direction: column;
            gap: 16px;
        }
    }
}

</style>