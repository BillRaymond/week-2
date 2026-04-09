import adapter from '@sveltejs/adapter-static';

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const isProjectPages =
	process.env.GITHUB_ACTIONS === 'true' &&
	repository.length > 0 &&
	repository !== `${process.env.GITHUB_REPOSITORY_OWNER}.github.io`;
const base = process.env.BASE_PATH ?? (isProjectPages ? `/${repository}` : '');

/** @type {import('@sveltejs/kit').Config} */
const config = {
	compilerOptions: {
		// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
		runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true)
	},
	kit: {
		adapter: adapter(),
		paths: {
			base
		}
	}
};

export default config;
