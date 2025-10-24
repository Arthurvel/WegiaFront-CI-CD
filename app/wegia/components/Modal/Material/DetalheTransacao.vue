  <template>

    <modal @fechar-modal="emit('fechar-modal')" class="modal-detalhe-transacao">

      <p><strong>Almoxarifado:</strong>  {{ transacao.almoxarifado.descricao }}</p>
      <p><strong>Origem:</strong> {{ transacao.parceiro.nome }}</p>
      <p><strong>Tipo:</strong>  {{ transacao.tipo_movimentacao.nome }}</p>
      <p><strong>Responsável:</strong>  {{ transacao.responsavel.nome }}</p>
      <p><strong>Valor Total:</strong>  R$ {{ valorTotal.toFixed(2).replace('.', ',') }}</p>
      <p><strong>Data:</strong>  {{ transacao.data }}</p>

      <tabela
        class="tabela"
        :cabecalhos="[
          { nome: 'Produto', chave: 'descricao_produto', ordenavel: false },
          { nome: 'Quantidade', chave: 'quantidade', ordenavel: false },
          { nome: 'Valor Unitario', chave: 'valor_unitario', ordenavel: false },
          { nome: 'Unidade', chave: 'descricao_unidade', ordenavel: false },
          { nome: 'Valor Total', chave: 'valor_total', ordenavel: false },
        ]"
        :linhas="linhas"
      />

    </modal>

  </template>

  <script setup lang="ts">

  const props = defineProps<{
    transacao: MaterialTransacaoInterface
  }>()

  const emit = defineEmits(['fechar-modal'])

  const valorTotal = computed(() => {
    return props.transacao.transacao_produto
      .reduce((total: number, item: {valor_unitario: string, quantidade: number}) => {
        return total + (item.quantidade * Number(item.valor_unitario))
      }, 0)
  })

  const linhas = computed(() => {
    return props.transacao.transacao_produto.map(t => {
      return {
        ...t,
        descricao_produto: t.produto.descricao,
        descricao_unidade: t.produto.unidade.descricao,
        valor_total: `R$ ${(Number(t.quantidade) * Number(t.valor_unitario)).toFixed(2)}`

      }
    })
  })

  </script>

  <style lang="scss">

  .modal-detalhe-transacao {
    .modal {
      height: calc(100% - 48px);
      width: calc(100% - 48px);

      p {
        margin-bottom: 8px;
        margin-left: 16px;
      }

      .tabela {
        margin-top: 24px;
      }
    }

  }

  </style>