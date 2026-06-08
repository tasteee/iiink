import { defineConfig } from 'tsdown'

export default defineConfig({
	entry: 'source/index.ts',
	outDir: 'build',
	tsconfig: 'tsconfig.json',
	dts: true,
	clean: true
})
