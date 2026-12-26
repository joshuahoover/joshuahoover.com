import { defineConfig } from 'cf/config';

export default defineConfig({
	accountId: 'a7d0070447e36be30282cae818cdb3d3',
	worker: {
		name: 'joshuahoover-com',
		compatibilityDate: '2026-12-23',
		domains: ['joshuahoover.com'],
		assets: {
			htmlHandling: 'auto-trailing-slash',
			notFoundHandling: '404-page',
		},
		workersDev: true,
	},
});
