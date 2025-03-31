<template>
  <div class="tabela">
    <div class="table-cabecalho">
      <div 
        v-for="cabecalho in cabecalhos" 
        :key="cabecalho.chave" 
        class="tabela-corpo-linha-coluna cabecalho"
        @click="ordernar(cabecalho.chave)"
      >
        {{ cabecalho.nome }}
        <span class="ordenador-icones" v-if="cabecalho.chave !== 'acao'">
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
        <div v-for="cabecalho in cabecalhos" :key="cabecalho.chave" class="tabela-corpo-linha-coluna">

          <div v-if="cabecalho.chave === 'acao'" class="icones">
            <i v-if="acao?.includes('editar')" class="fas fa-edit" @click.stop="editar(linha)"></i>
            <i v-if="acao?.includes('baixar')" class="fas fa-download" @click.stop="baixar(linha)"></i>
            <i v-if="acao?.includes('deletar')" class="fas fa-trash" @click.stop="toggleModalExcluir(linha)"></i>
          </div>

          <span v-else>
            {{ linha[cabecalho.chave] }}
          </span>

        </div>
      </div>
    </div>

    <div class="sem-corpo" v-else>
        <p>Ainda não possui registros cadastrados.</p>
    </div>
  </div>

  <ModalConfirmarExclusao 
    v-if="modalExcluirAberto"
    @fechar-modal="toggleModalExcluir(null)"
    @confirmar="excluir"
  />
</template>

<script setup lang="ts">
const props = defineProps({
  cabecalhos: Array as PropType<{ nome: string, chave: string }[]>,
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
  display: flex;
  border-radius: 8px;
  flex-direction: column;
  overflow: hidden;
  width: 100%;

  .table-cabecalho {
    background-color: $color-primary;
    color: $color-white;
    display: flex;
    font-weight: bold;

    .cabecalho {
      align-items: center;
      cursor: pointer;
      display: flex;
      font-weight: bold;
      justify-content: space-between;
      text-transform: capitalize;

      .ordenador-icones {
        display: flex;
        flex-direction: column;

        .seta {
          color: #bbb;
          font-size: 12px;
          transition: color 0.3s;
        }

        .seta.active {
          color: $color-white;
          font-weight: bold;
        }

        .seta.hidden {
          visibility: hidden;
        }
      }
    }
  }

  .tabela-corpo-linha-coluna {
    flex: 1;
    padding: 16px;
    text-align: left;
    min-width: 100px;
    position: relative;


    .icones {
      display: flex;
      flex-direction: row;
      gap: 8px;

      .fa-download, .fa-edit {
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

  .tabela-corpo {
    display: flex;
    flex-direction: column;    

    .tabela-corpo-linha {
      align-items: center;
      background-color: $color-white;
      border-bottom: 1px solid #ddd;
      cursor: pointer;
      display: flex;
      transition: background-color 0.2s;
 
      &:hover {
        background-color: $color-quinary;
        color: $color-white;
        font-weight: bold;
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
