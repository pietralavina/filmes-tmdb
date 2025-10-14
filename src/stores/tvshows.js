import { reactive, computed } from 'vue';
import { defineStore } from 'pinia';
import api from '@/plugins/axios';

export const useTvShowStore = defineStore('tvShow', () => {
  const state = reactive({
    currentTvShow: {},
  });

  const currentTvShow = computed(() => state.currentTvShow);

  const getTvShowDetail = async (tvId) => {
    const response = await api.get(`tv/${tvId}`);
    state.currentTvShow = response.data;
  };

  return { currentTvShow, getTvShowDetail };
});
