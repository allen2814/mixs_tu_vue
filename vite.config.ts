import { defineApplicationConfig } from '@vben/vite-config';

export default defineApplicationConfig({
  overrides: {
    optimizeDeps: {
      include: [
        'echarts/core',
        'echarts/charts',
        'echarts/components',
        'echarts/renderers',
        'qrcode',
        '@iconify/iconify',
        'ant-design-vue/es/locale/zh_CN',
        'ant-design-vue/es/locale/en_US',
      ],
    },
    server: {
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:9501',
          changeOrigin: true,
          ws: true,
          rewrite: (path) => path.replace(new RegExp(`^/api`), ''),
          // only https
          // secure: false
        },
        '/uploadFile': {
          target: 'http://127.0.0.1:9501/system/uploadFile',
          changeOrigin: true,
          ws: true,
          rewrite: (path) => path.replace(new RegExp(`^/uploadFile`), ''),
        },
        '/uploadImage': {
          target: 'http://127.0.0.1:9501/system/uploadImage',
          changeOrigin: true,
          ws: true,
          rewrite: (path) => path.replace(new RegExp(`^/uploadImage`), ''),
        },
      },
      warmup: {
        clientFiles: ['./index.html', './src/{views,components}/*'],
      },
    },
  },
});
