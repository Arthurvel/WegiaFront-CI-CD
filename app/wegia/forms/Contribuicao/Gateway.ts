import type { FormularioInterface } from "~/interface/Formulario/FormularioInterface";
import type { FetchError } from 'ofetch'

export const cadastrarGateway = {
  titulo: '',
  itens: [
      {
        nome: 'plataforma',
        label: "Plataforma",
        type: 'text',
        value: '',
        erro: '',
        validacao: ValidateForm.obrigatorio,
        obrigatorio: true
      },
      {
        nome: 'endPoint',
        label: "EndPoint",
        type: 'text',
        value: '',
        erro: '',
        validacao: ValidateForm.obrigatorio,
        obrigatorio: true
      },
      {
        nome: 'token',
        label: "Token",
        type: 'text',
        value: '',
        erro: '',
        validacao: ValidateForm.obrigatorio,
        obrigatorio: true
      },
      {
        nome: 'status',
        label: "Status",
        type: 'radio',
        value: 0,
        erro: '',
        opcoes: [
            { value: 0, texto: 'Desativado' },
            { value: 1, texto: 'Ativado' }
        ]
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
