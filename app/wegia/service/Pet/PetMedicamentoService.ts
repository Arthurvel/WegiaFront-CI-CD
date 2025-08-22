import BaseService from '../Base/BaseService'

class PetMedicamentoService  extends BaseService <PetMedicamentoCadastrarInterface, PetMedicamentoCadastrarInterface, PetMedicamentoBuscarTodosParamsInterface> {

  constructor() {
    super('/medicamento')
  }

}
export default new PetMedicamentoService();
