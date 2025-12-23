export interface ContribuicaoPagamentoCadastrarInterface {
  id_socio: number
  id_contribuicao_meioPagamento: number
  valor: number
  parcelas: number
  data_vencimento: number
  cartao_hash: string | null
}