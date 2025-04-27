<template>
    <div class="cadastrar-medicamento-pet">
  
      <div class="form-container">
  
        <div class="formularios">
          <FormsVariasSessoes 
            v-if="etapaAtual == 1"
            :titulo="titulo"
            :formulario="formulario"
            @enviarFormulario="enviarFormulario"
          />
        </div>
  
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { cadastrarMedicamentoPet } from '~/forms/pet/cadastrarMedicamentoPet';
  import { criarFormData } from '~/utils/FormDataTransform';
  import { useMedicamentoPetStore } from '~/stores/medicamentoPet';
  
  const router = useRouter();
  const menuSectionStore = useMenuSectionStore();
  const medicamentoPetStore = useMedicamentoPetStore();
  
  menuSectionStore.setTitulo("Cadastrar Medicamento do Pet");
  menuSectionStore.setComplemento("Preencha os dados do medicamento");
  
  const etapas = [
    { label: 'Cadastro de Medicamento', icon: 'fa-solid fa-syringe' }
  ];
  const etapaAtual = ref(1);
  const titulo = computed(() => etapas[etapaAtual.value - 1].label);
  
  const formulario = reactive(cadastrarMedicamentoPet);
  
  const enviarFormulario = async () => {
    const formData = criarFormData(formulario);
  
    try {
      await medicamentoPetStore.fetchCriarMedicamentoPet(formData);
      limparCampos(formulario);
      router.push('/');
    } catch (error) {
      console.error(error);
    }
  };
  
  const handleStepChange = (index: number) => {
    if (index + 1 <= etapaAtual.value) etapaAtual.value = index + 1;
  };
  </script>
  
  <style scoped lang="scss">
  .cadastrar-medicamento-pet {
  
    .form-container {
      display: flex;
      gap: 24px;
      padding: 48px;
  
      .formularios {
        width: 100%;
      }
    }
  
  }
  </style>
  