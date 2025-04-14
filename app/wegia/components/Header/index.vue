<template>
    <header>
        <img src="@/assets/img/logo_wegia.png" alt="Logo do wegia" class="logo">

        <div class="dados">
            <div class="notificacoes">
                <span class="intercorrencias">
                    Intercorrências
                </span>
                <i class="fa fa-bell"></i>
            </div>

            <div class="perfil">
                <img src="@/assets/img/sem_foto.png" alt="Foto de perfil">
                <div>
                    <span class="nome">{{ pessoa.nome }}</span>
                    <span class="cargo">Cargo</span>
                </div>
                <i class="fas fa-chevron-down"></i>
            </div>
        </div>
        
    </header>
</template>

<script setup lang="ts">

const pessoaStore = usePessoaStore()

const pessoa = computed(() => pessoaStore.getPessoa)

</script>

<style scoped lang="scss">

header {
    align-items: center;
    display: flex;
    height: 72px;
    justify-content: space-between;
    padding: 0 24px;
    width: 100%;

    .logo {
        height: 35px;
        width: 52px;

        @include sm {
            height: 50px;
            width: 72px;
        }
    }

    .dados {
        align-items: center;
        display: flex;
        gap: 36px;

        .notificacoes {
            align-items: center;
            color: $color-primary;
            display: flex;
            gap: 8px;

            .intercorrencias {
                display: none;
                
                @include md {
                    display: block;
                }
            }
            
        }
        .perfil {
            align-items: center;
            display: flex;
    
            img {
                height: 46px;
                width: 46px;
                margin-right: 8px;
            }
            
            &>div {

                @include sm {
                    margin-right: 42px;
                }
                

                .nome {
                    font-size: 13px;
                    line-height: 16px;
                }

                .cargo {
                    color: $color-senary;
                }

                span {
                    display: block;
                    font-size: 11px;
                }

            }

            i {
                display: none;

                @include sm {
                    display: block;
                }
            }


        }
    }

}

</style>