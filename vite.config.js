import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    target: ['es2020', 'safari14', 'ios14', 'chrome87', 'firefox78', 'edge88'],
    cssTarget: 'safari14'
  }
})
