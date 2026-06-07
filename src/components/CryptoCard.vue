<script setup lang="ts">
import type { Crypto } from "../types/Crypto";

defineProps<{
  crypto: Crypto;
}>();
</script>

<template>
  <div class="card">
    <div class="rank">
      <small>Rank</small>
      <h2>{{ crypto.rank }}</h2>
    </div>

    <div class="info">
      <small>{{ crypto.name }}</small>
      <h2>{{ crypto.symbol }}</h2>
    </div>

    <div class="price">
      <small>USD</small>
      <h2>{{ crypto.price_usd }}</h2>
    </div>
  </div>
</template>

<style scoped>
.card {
  display: flex;
  align-items: center;
  background: #f5e8c3;
  border: 1px solid #d4c083;
  padding: 12px;
  margin-bottom: 6px;
}

.rank {
  flex: 1;
  text-align: center;
}

.info {
  flex: 2;
}

.price {
  flex: 1;
  text-align: right;
}

small {
  color: #555;
  font-size: 12px;
}

h2 {
  margin: 0;
  font-size: 20px;
  font-weight: bold;
}

.card,
.rank,
.info,
.price,
small,
h2 {
  font-family: Arial, sans-serif !important;
}
</style>