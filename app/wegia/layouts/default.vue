<template>
    <div class="div-layout">
        <Header />

        <div class="fundo-de-tela">
            <Menu />

            <main>
                <div class="titulo-sessao">
                    <h2>{{ titulo }}</h2>
                    <div>
                        <i class="fas fa-home"></i> / {{ complemento }}
                    </div>
                </div>
                <Loading v-if="carregando" />
                <slot v-else />
            </main>
        </div>

    </div>
</template>

<script setup lang="ts">

const menuSectionStore = useMenuSectionStore()
const pessoaStore = usePessoaStore()

const carregando = computed(() => pessoaStore.getCarregandoMe)

const titulo = computed(() => menuSectionStore.getTitulo)
const complemento = computed(() => menuSectionStore.getComplemento)

</script>

<style scoped lang="scss">

.div-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;

  .fundo-de-tela {
    background-color: $color-septenary;
    display: flex;
    flex: 1;
    height: auto;
    padding: 8px 8px 8px 0;
    overflow-x: hidden;
    width: 100vw;

    main {
        background: $color-tenth;
        border-radius: 24px;
        height: fit-content;
        margin-left: 64px;
        min-height: 100%;
        width: 100%;

        @include md {
            margin-left: 0;
        }

        .titulo-sessao {
            align-items: center;
            background-color: $color-quaternary;
            border-top-left-radius: 21px;
            border-top-right-radius: 21px;
            color: $color-nonary;
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            padding: 16px 32px;

            h2 {
                font-size: 24px;
            }

            div {
                align-items: center;
                display: none;
                gap: 8px;
                font-size: 16px;

                @include md {
                    display: flex;
                }

                i {
                    font-size: 16px;
                }
            }
        }
    }
  }
}

</style>