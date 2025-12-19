import type { FormularioInterface } from "~/interface/Formulario/FormularioInterface";
import type { FetchError } from 'ofetch'

export const cadastrarPessoaSocio = {
  titulo: '',
  itens: [
      {
        nome: 'nome',
        label: "Nome Socio",
        type: 'text',
        value: '',
        erro: '',
        validacao: ValidateForm.obrigatorio,
        obrigatorio: true
      },
      {
        nome: 'cpf',
        label: "Cpf/Cnpj",
        type: 'text',
        value: '',
        erro: '',
        mask: Mascara.cpfCnpj,
        validacao: ValidateForm.obrigatorio,
        obrigatorio: true,
        desabilitado: true
      },
      {
        nome: 'telefone',
        label: "Telefone",
        type: 'text',
        value: '',
        erro: '',
          regex: /\D/g,
        mask: '(##) #####-####',
        formatarParaEnviar: [/\D/g, ''],
        validacao: ValidateForm.telefoneValido,
        formatarParaAdicionarNoForm: FormatarParaForm.formatarTelefone,
        obrigatorio: true
      },
      {
        nome: 'data_nascimento',
        label: "Data de nascimento",
        type: 'text',
        value: '',
        erro: '',
        regex: /\D/g,
        mask: '##/##/####',
        formatarParaEnviar: [/(^\d{2})\/(\d{2})\/(\d{4})$/, '$3-$2-$1'],
        formatarParaAdicionarNoForm: FormatarParaForm.formatarDataParaBR,
        validacao: ValidateForm.dataMenorQueHoje
      },

  ]
}

export const cadastrarSocio = {
  titulo: '',
  itens: [
      {
        nome: 'email',
        label: "E-mail",
        type: 'text',
        value: '',
        erro: '',
        validacao: ValidateForm.emailValido,
        obrigatorio: true
      },
      {
        nome: 'data_referencia',
        label: "Data referência (ínicio contribuição)",
        type: 'text',
        value: '',
        erro: '',
        regex: /\D/g,
        mask: '##/##/####',
        formatarParaEnviar: [/(^\d{2})\/(\d{2})\/(\d{4})$/, '$3-$2-$1'],
        validacao: ValidateForm.dataMenorQueHoje,
        obrigatorio: true
      },
      {
        nome: 'valor_periodo',
        label: "Valor/período em R$",
        type: 'text',
        value: '',
        erro: '',
        mask: Mascara.dinheiro,
        formatarParaEnviar: [/,/g, '.'],
        validacao: ValidateForm.obrigatorio,
        obrigatorio: true
      },
      {
        nome: 'id_sociostatus',
        label: "Status",
        type: 'select',
        storeOpcoes: {
          store: useSocioStatusStore,
          stateProp: 'getStatusParaFiltro'
        },
        value: '',
        erro: '',
        validacao: ValidateForm.obrigatorio,
        obrigatorio: true
      },
      {
        nome: 'id_sociotag',
        label: "Grupo",
        type: 'select',
        storeOpcoes: {
          store: useSocioTagStore,
          stateProp: 'getTagsFiltros'
        },
        value: '',
        erro: '',
        validacao: ValidateForm.obrigatorio,
        obrigatorio: true
      },
      {
        nome: 'periodicidade',
        label: "Periodiciade (Contribuinte)",
        type: 'select',
        storeOpcoes: {
          store: useSocioTipoStore,
          stateProp: 'tiposPeriocidade'
        },
        value: '',
        erro: '',
        validacao: ValidateForm.obrigatorio,
        obrigatorio: true
      },
      {
        nome: 'contribuicao',
        label: "Tipo de contribuição",
        type: 'select',
        storeOpcoes: {
          store: useSocioTipoStore,
          stateProp: 'tiposContribuicao'
        },
        value: '',
        erro: '',
        validacao: ValidateForm.obrigatorio,
        obrigatorio: true
      },
  ]
}

export const cadastrarSocioFormExterno = {
  titulo: '',
  itens: [
      {
        nome: 'nome',
        label: "Nome",
        type: 'text',
        value: '',
        erro: '',
        validacao: ValidateForm.obrigatorio,
        obrigatorio: true
      },
      {
        nome: 'data_nascimento',
        label: "Data de nascimento",
        type: 'text',
        value: '',
        erro: '',
        regex: /\D/g,
        mask: Mascara.data,
        formatarParaEnviar: [/(^\d{2})\/(\d{2})\/(\d{4})$/, '$3-$2-$1'],
        validacao: ValidateForm.dataMenorQueHoje,
        obrigatorio: true
      },
      {
        nome: 'email',
        label: "E-mail",
        type: 'text',
        value: '',
        erro: '',
        validacao: ValidateForm.emailValido,
        obrigatorio: true,
        desabilitado: false
      },
      {
        nome: 'telefone',
        label: "Telefone",
        type: 'text',
        value: '',
        erro: '',
        regex: /\D/g,
        mask: '(##) #####-####',
        validacao: ValidateForm.telefoneValido,
        obrigatorio: true
      },

  ]
}

export const enviarCadastrarGateway = async (formulario: { titulo: string; itens: FormularioInterface[] }) => {

  const contribuicaoGatewayStore = useContribuicaoGatewayStore()
  const alertStore = useAlertStore()

  const validacao = await ValidateForm.validate([formulario])

  if(!validacao) return {status: 422, json: {}}

  const data = formatFormToJson([ formulario])

  try {
    await contribuicaoGatewayStore.fetchCadastrarGateways(data)
    alertStore.mostrarAlerta('success', 'Sucesso ao cadastrar Gateway!')
  } catch (e) {
    alertStore.mostrarAlerta('error', 'Erro ao cadastrar Gateway!')
    throw e as FetchError<ErroApiInterface>
  }
}

export const enviarAtualizarGateway = async (
  id: number,
  formulario: { titulo: string; itens: FormularioInterface[] }
) => {

  const contribuicaoGatewayStore = useContribuicaoGatewayStore()
  const alertStore = useAlertStore()

  const validacao = await ValidateForm.validate([formulario])

  if(!validacao) return {status: 422, json: {}}

  const data = formatFormToJson([formulario])

  try {
    await contribuicaoGatewayStore.fetchAtualizarGateways(id, data)
    alertStore.mostrarAlerta('success', 'Sucesso ao atualizar Gateway!')
  } catch (e) {
    alertStore.mostrarAlerta('error', 'Erro ao atualizar Gateway!')
    throw e as FetchError<ErroApiInterface>
  }
}
