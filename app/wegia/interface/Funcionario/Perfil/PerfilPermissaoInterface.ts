import type {PermissaoInterface} from '../Permissao/PermissaoInterface'

export interface PerfilPermissaoInterface {
  id_perfil: number
  nome: string
  cargo: string
  permissoes: PermissaoInterface[]
}