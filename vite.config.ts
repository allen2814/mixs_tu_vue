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
        // '/basic-api': {
        //   target: 'http://manage.xiread.cn/basic-api',
        //   changeOrigin: true,
        //   ws: true,
        //   rewrite: (path) => path.replace(new RegExp(`^/basic-api`), ''),
        // },
        '/basic-api': {
          target: 'http://dev.test.mixs.cn/basic-api',
          changeOrigin: true,
          ws: true,
          rewrite: (path) => path.replace(new RegExp(`^/basic-api`), ''),
        },
        '/uploadFile': {
          target: 'http://127.0.0.1:9505/system/uploadFile',
          changeOrigin: true,
          ws: true,
          rewrite: (path) => path.replace(new RegExp(`^/uploadFile`), ''),
        },
        '/uploadImage': {
          target: 'http://127.0.0.1:9505/system/uploadImage',
          changeOrigin: true,
          ws: true,
          rewrite: (path) => path.replace(new RegExp(`^/uploadImage`), ''),
        },
      },
      open: true, // 项目启动后，自动打开
      warmup: {
        clientFiles: ['./index.html', './src/{views,components}/*'],
      },
    },
  },
});
