import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import legacy from '@vitejs/plugin-legacy'

export default defineConfig({
	base: '/TravelD-local-works/', // ← для VK Mini Apps и GitHub Pages
	plugins: [
		react(),
		legacy({
			targets: ['defaults', 'not IE 11'],
		}),
	],
	build: {
		outDir: 'build',
		emptyOutDir: true,
	},
	server: {
		allowedHosts: ['localhost', '.serverusercontent.com'],
		port: 5173,
	},
	optimizeDeps: {
		force: true,
	},
})
