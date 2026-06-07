<script setup lang="ts">
import { ref, onMounted } from "vue";
import CryptoCard from "./components/CryptoCard.vue";
import { getCryptos } from "./services/api";
import type { Crypto } from "./types/Crypto";

const cryptos = ref<Crypto[]>([]);
const loading = ref(false);

const loadData = async () => {
  try {
    loading.value = true;

    const data = await getCryptos();

    cryptos.value = data.map((item: any) => ({
      rank: item.rank,
      name: item.name,
      symbol: item.symbol,
      price_usd: item.price_usd,
    }));
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadData();
});
</script>

<template>
  <div class="phone">
    <button @click="loadData" class="refresh-btn">
      Refresh
    </button>

    <p v-if="loading">Loading...</p>

    <CryptoCard
      v-for="crypto in cryptos"
      :key="crypto.rank"
      :crypto="crypto"
    />
  </div>
</template>

<style scoped>
.phone {
  width: 360px;
  margin: 20px auto;
  padding: 15px;
  background: #f0f0f0;
  border-radius: 20px;
}

.refresh-btn {
  display: block;
  margin: 0 auto 15px;
  background: #1565d8;
  color: white;
  border: none;
  padding: 10px 25px;
  border-radius: 5px;
  cursor: pointer;
}
</style>