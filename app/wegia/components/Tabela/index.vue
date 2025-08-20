<template>
  <div class="tabela">
    <div class="table-cabecalho">
      <div
        v-for="cabecalho in cabecalhos"
        :key="cabecalho.chave"
        class="tabela-corpo-linha-coluna cabecalho"
        @click="(cabecalho.ordenavel ?? true) && cabecalho.chave !== 'acao' && ordernar(cabecalho.chave)"
      >
        {{ cabecalho.nome }}
        <span class="ordenador-icones" v-if="(cabecalho.ordenavel ?? true) && cabecalho.chave !== 'acao'">
          <span
            class="seta up"
            :class="{ active: orderBy === cabecalho.chave && tipoOrderBy === 'ASC', hidden: orderBy === cabecalho.chave && tipoOrderBy !== 'ASC' }"
          >▲</span>
          <span
            class="seta down"
            :class="{ active: orderBy === cabecalho.chave && tipoOrderBy === 'DESC', hidden: orderBy === cabecalho.chave && tipoOrderBy !== 'DESC' }"
          >▼</span>
        </span>
      </div>
    </div>

    <div class="tabela-corpo" v-if="linhas.length">
      <div v-for="(linha, index) in linhas" :key="index" @click="clickLinha(linha)" class="tabela-corpo-linha">
        <div
          v-for="cabecalho in cabecalhos"
          :key="cabecalho.chave"
          class="tabela-corpo-linha-coluna"
          :data-label="cabecalho.nome"
        >
          <div v-if="cabecalho.chave === 'acao'" class="icones">
            <slot name="acao" :linha="linha" />
            <i v-if="acao?.includes('editar')" class="fas fa-edit" @click.stop="editar(linha)"></i>
            <i v-if="acao?.includes('baixar')" class="fas fa-download" @click.stop="baixar(linha)"></i>
            <i v-if="acao?.includes('deletar')" class="fas fa-trash" @click.stop="toggleModalExcluir(linha)"></i>
          </div>
          <template v-else>
            <slot :name="cabecalho.chave" :linha="linha">
              <span :class="cabecalho.chave">{{ linha[cabecalho.chave] }}</span>
            </slot>
          </template>
        </div>
      </div>
    </div>

    <div class="sem-corpo" v-else>
        <p>Ainda não possui registros cadastrados.</p>
    </div>

    <ModalConfirmarExclusao
      v-if="modalExcluirAberto"
      @fechar-modal="toggleModalExcluir(null)"
      @confirmar="excluir"
    />
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  cabecalhos: Array as PropType<{ nome: string, chave: string, ordenavel: boolean }[]>,
  linhas: Array,
  orderBy: String,
  tipoOrderBy: String,
  acao: Array
});

const emit = defineEmits(['atualizar-orderBy', 'click-linha', 'excluir', 'baixar', 'editar']);

const modalExcluirAberto = ref(false)
const linhaASerExcluida = ref(null)

const clickLinha = (value: Object) => {
  emit('click-linha', value)
}

const toggleModalExcluir = (linha: any) => {
  linhaASerExcluida.value = linha
  modalExcluirAberto.value = !modalExcluirAberto.value
}

const excluir = () => {
  emit('excluir', linhaASerExcluida.value)
  modalExcluirAberto.value = false
}

const editar = (linha: any) => {
  emit('editar', linha)
}

const baixar = (linha: any) => {
  emit('baixar', linha)
}

const ordernar = (chave: string) => {
  if(chave == 'acao') return

  if (props.orderBy === chave) {
    const tipo = props.tipoOrderBy === 'ASC' ? 'DESC' : 'ASC'
    emit('atualizar-orderBy', { orderBy: chave, tipoOrderBy: tipo })
    return
  }

  emit('atualizar-orderBy', { orderBy: chave, tipoOrderBy: 'ASC' })
}
</script>

<style scoped lang="scss">

.tabela {
  width: 100%;
  display: flex;
  flex-direction: column;

  .table-cabecalho {
    display: none;

    @include md {
      display: flex;
      background-color: $color-primary;
      color: $color-white;
      font-weight: bold;

      .cabecalho {
        flex: 1;
        padding: 16px;
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        align-items: center;

        .ordenador-icones {
          display: flex;
          flex-direction: column;

          .seta {
            color: #bbb;
            font-size: 12px;
            transition: color 0.3s;

            &.active {
              color: $color-white;
            }

            &.hidden {
              visibility: hidden;
            }
          }
        }
      }
    }
  }

  .tabela-corpo {
    display: flex;
    flex-direction: column;
    gap: 16px;

    @include md {
      gap: 0px;
    }

    .tabela-corpo-linha {
      background-color: $color-white;
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      transition: background-color 0.2s;
      cursor: pointer;

      &:hover {
        background-color: $color-quinary;
        color: $color-white;
      }

      @include md {
        flex-direction: row;
        border-radius: 0;
        border: none;
        border-bottom: 1px solid #ddd;
        padding: 0;
      }

      .tabela-corpo-linha-coluna {
        align-items: center;
        display: flex;
        flex-direction: column;
        flex-wrap: wrap;
        justify-content: space-between;
        position: relative;

        &::before {
          content: attr(data-label);
          font-weight: bold;
          text-transform: capitalize;
        }

        @include md {
          flex: 1;
          padding: 16px;
          padding-left: 16px;

          &::before {
            content: none;
          }
        }

        @include sm {
          align-items: center;
          flex-direction: row;
        }

        span {
          text-align: center;

          @include sm {
            text-align:unset;
          }
        }

        .icones {
          display: flex;
          gap: 8px;

          .fa-download,
          .fa-edit {
            background-color: $color-primary;
            border-radius: 8px;
            color: $color-white;
            padding: 12px;
          }

          .fa-trash {
            background-color: $color-error;
            border-radius: 8px;
            color: $color-white;
            padding: 12px;
          }
        }
      }
    }
  }

  .sem-corpo {
    background-color: $color-white;
    padding: 24px;

    p {
      margin: auto;
      width: fit-content;
    }
  }
}
</style>
