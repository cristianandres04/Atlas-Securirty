// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// GitHub Pages publica el sitio en https://cristianandres04.github.io/Atlas-Securirty/
// Si algún día usas un dominio propio, cambia `site` y quita `base`.
export default defineConfig({
	site: 'https://cristianandres04.github.io',
	base: '/Atlas-Securirty',
	integrations: [
		starlight({
			title: 'Atlas Security',
			description: 'La búsqueda del Atlas de la Seguridad de la Información: mapa, bitácora, guías y proyectos.',
			logo: { src: './src/assets/logo.svg' },
			defaultLocale: 'root',
			locales: {
				root: { label: 'Español', lang: 'es' },
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/cristianandres04/Atlas-Securirty' },
			],
			customCss: ['./src/styles/custom.css'],
			lastUpdated: true,
			sidebar: [
				{ label: 'Mapa', items: [{ autogenerate: { directory: 'mapa' } }] },
				{ label: 'Bitácora', items: [{ autogenerate: { directory: 'bitacora' } }] },
				{ label: 'Guías', items: [{ autogenerate: { directory: 'guias' } }] },
				{ label: 'Laboratorios', items: [{ autogenerate: { directory: 'laboratorios' } }] },
				{ label: 'Proyectos', items: [{ autogenerate: { directory: 'proyectos' } }] },
			],
		}),
	],
});
