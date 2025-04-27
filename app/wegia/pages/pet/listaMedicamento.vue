<template>
    <div class="listar-medicamento-pet">
  
      <div class="topo">
        <h1>Lista de Medicamentos</h1>
        <ButtonPadrao @click="irParaCadastro" texto="Cadastrar Novo Medicamento" icone="fa-solid fa-plus" />
      </div>
  
      <TabelaPadrao 
        :colunas="colunas" 
        :dados="listaMedicamentos" 
        :carregando="carregando"
      />
  
    </div>
  </template>
  
  <script setup lang="ts">
  import { useMedicamentoPetStore } from '~/stores/medicamentoPet';
  import { onMounted, ref } from 'vue';
  
  const router = useRouter();
  const medicamentoPetStore = useMedicamentoPetStore();
  
  const carregando = ref(false);
  
  const colunas = [
    { label: 'Pet', campo: 'petAtendido.nome' },
    { label: 'Nome do Medicamento', campo: 'nome' },
    { label: 'Aplicação', campo: 'aplicacao' },
    { label: 'Observações', campo: 'observacoes' },
  ];
  
  const listaMedicamentos = ref([]);
  
  const buscarMedicamentos = async () => {
    try {
      carregando.value = true;
      await medicamentoPetStore.fetchListaMedicamentosPet();
      listaMedicamentos.value = medicamentoPetStore.getListaMedicamentosPet;
    } catch (error) {
      console.error(error);
    } finally {
      carregando.value = false;
    }
  };
  
  const irParaCadastro = () => {
    router.push('/medicamentoPet/cadastrar');
  };
  
  onMounted(() => {
    buscarMedicamentos();
  });
  </script>
  
  <style scoped lang="scss">
  .listar-medicamento-pet {
  
    .topo {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }
  
  }
  </style>
  