// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      link: [
        {
          rel: 'stylesheet',
          href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css',
        },
      ],
    },
  },
  
  runtimeConfig: {
    public: {
      BASE_URL_API_WEGIA: process.env.BASE_URL_API_WEGIA, 
      BASE_URL_API_CEP: process.env.BASE_URL_API_CEP, 
    },

  },

  vite: {
    server: {
      proxy: {
        '/wegia/': {
          target: process.env.BASE_URL_API_WEGIA,
          ws: true,
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace('/wegia/', '/')
        }
      }
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "@/assets/scss/variables" as *;
            @use "@/assets/scss/responsive" as *;
          `,
        },
      },
    },
  },

  modules: ['@pinia/nuxt'],
  css: ["@/assets/scss/default.scss"],

  imports: {
    dirs: [
      'stores',
      'interface',
    ]
  },

  pinia: {
    storesDirs: ['./stores/**'],
  },
  

  compatibilityDate: '2024-11-01',
  devtools: { enabled: true }
})
