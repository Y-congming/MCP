import { defineStore } from 'pinia';

export const useAppStore = defineStore('app', {
  state: () => ({
    apiBaseUrl: 'http://localhost:8000',
    apiKey: '',
    theme: 'dark' as 'dark' | 'light'
  }),
  actions: {
    setApiBaseUrl(url: string) {
      this.apiBaseUrl = url;
    },
    setApiKey(key: string) {
      this.apiKey = key;
    },
    setTheme(theme: 'dark' | 'light') {
      this.theme = theme;
    }
  }
});


