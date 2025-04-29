<template>
  <div class="cadastrar-adotante">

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
import { cadastrarAdotante } from '~/forms/pet/cadastrarAdotante';
import { criarFormData } from '~/utils/FormDataTransform';
import { useAdotanteStore } from '~/stores/adotanteStore';

const router = useRouter();
const menuSectionStore = useMenuSectionStore();
const adotanteStore = useAdotanteStore();

menuSectionStore.setTitulo("Cadastrar Adotante");
menuSectionStore.setComplemento("Preencha os dados do adotante");

const etapas = [
  { label: 'Cadastro de Adotante', icon: 'fa-solid fa-user' }
];
const etapaAtual = ref(1);
const titulo = computed(() => etapas[etapaAtual.value - 1].label);

const formulario = reactive(cadastrarAdotante);

const enviarFormulario = async () => {
  const formData =  await criarFormData(formulario);

  try {
    await adotanteStore.fetchCriarAdotante(formData);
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
.cadastrar-adotante {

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
