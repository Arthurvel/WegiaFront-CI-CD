<template>
    <div class="abas-container">
      <div class="abas">
        <button
          v-for="(tab, index) in tabs"
          :key="index"
          @click="selectedTab = index"
          :class="{ ativa: selectedTab === index }"
        >
          {{ tab }}
        </button>
      </div>
      <div class="tab-content">
        <slot :name="selectedTab"></slot>
      </div>
    </div>
  </template>
  
<script>
  export default {
    props: {
      tabs: {
        type: Array,
        required: true
      }
    },
    data() {
      return {
        selectedTab: 0
      };
    },
  };
</script>
  
<style scoped lang="scss">

.abas-container {

    .abas {
        border-bottom: 2px solid $color-secondary;
        display: flex;
        flex-wrap: wrap;

        button {
            background: none;
            border: none;
            border-bottom: 2px solid transparent;
            cursor: pointer;
            font-size: 16px;
            padding: 10px 20px;
        }
        
        button.ativa {
            border-bottom: 2px solid $color-primary;
            font-weight: bold;
        }
    }
}
</style>
  