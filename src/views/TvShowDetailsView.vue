<script setup>
import { defineProps, onMounted } from 'vue';
import { useTvShowStore } from '@/stores/tvshows';
const tvShowStore = useTvShowStore();

const props = defineProps({
  tvId: {
    type: Number,
    required: true,
  },
});

onMounted(async () => {
  await tvShowStore.getTvShowDetail(props.tvId);
});
</script>

<template>
  <div class="main">
    <div class="content">
      <img
        :src="`https://image.tmdb.org/t/p/w185${tvShowStore.currentTvShow.poster_path}`"
        :alt="tvShowStore.currentTvShow.name"
      />

      <div class="details">
        <h1>Série: {{ tvShowStore.currentTvShow.name }}</h1>
        <p>{{ tvShowStore.currentTvShow.tagline }}</p>
        <p>{{ tvShowStore.currentTvShow.overview }}</p>
        <p>Orçamento: ${{ tvShowStore.currentTvShow.budget }}</p>
        <p>Avaliação: {{ tvShowStore.currentTvShow.vote_average }}</p>
      </div>
    </div>
  </div>

  <p>Produtoras</p>
  <div class="companies">
    <template
      v-for="company in tvShowStore.currentTvShow.production_companies"
      :key="company.id"
    >
      <img
        v-if="company.logo_path"
        :src="`https://image.tmdb.org/t/p/w92${company.logo_path}`"
        :alt="company.name"
      />
      <p v-else>{{ company.name }}</p>
    </template>
  </div>
</template>

<style scoped>
.companies {
  display: flex;
  flex-direction: row;
  column-gap: 3rem;
  align-items: center;
  margin-bottom: 2rem;
}
</style>
