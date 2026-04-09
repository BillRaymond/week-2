<script lang="ts">
	const themes = [
		{ accent: '#ff6b57', accent2: '#ffb84d' },
		{ accent: '#0f9d8f', accent2: '#6ddccf' },
		{ accent: '#2563eb', accent2: '#7dd3fc' }
	];

	let activeTheme = $state(0);
	let theme = $derived(themes[activeTheme]);

	function cycleTheme() {
		activeTheme = (activeTheme + 1) % themes.length;
	}
</script>

<svelte:head>
	<title>Hello World</title>
	<meta
		name="description"
		content="A modern static starter site built with SvelteKit, Tailwind CSS, and GitHub Pages-friendly prerendering."
	/>
</svelte:head>

<div
	class="min-h-screen overflow-hidden bg-[linear-gradient(135deg,#f8f3ec_0%,#eef6ff_100%)] text-slate-900"
	style={`--accent: ${theme.accent}; --accent-2: ${theme.accent2};`}
>
	<div class="pointer-events-none absolute inset-0">
		<div class="bg-wash-one absolute top-0 left-0 h-80 w-80 rounded-full blur-3xl"></div>
		<div class="bg-wash-two absolute right-0 bottom-0 h-80 w-80 rounded-full blur-3xl"></div>
	</div>

	<main
		class="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 py-16 sm:px-10 lg:grid-cols-2 lg:px-16"
	>
		<section class="max-w-2xl">
			<p class="mb-4 text-xs font-semibold tracking-[0.28em] text-slate-500 uppercase">
				Single-Page Website
			</p>
			<h1 class="text-5xl leading-none font-black text-balance sm:text-7xl lg:text-8xl">
				Hello, World.
			</h1>
			<p class="mt-6 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
				A fresh, modern starter page rebuilt with SvelteKit and Tailwind so it is ready for a
				smoother local workflow, GitHub Pages deployment, and future component-based growth.
			</p>

			<div class="mt-8 flex flex-wrap items-center gap-4">
				<button
					class="rounded-full px-6 py-4 text-sm font-bold text-white shadow-[0_14px_35px_rgba(255,107,87,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_44px_rgba(255,107,87,0.32)]"
					style="background: linear-gradient(135deg, var(--accent), var(--accent-2));"
					type="button"
					onclick={cycleTheme}
				>
					Accent {activeTheme + 1} Active
				</button>

				<div
					class="rounded-full border border-white/70 bg-white/60 px-4 py-2 text-sm text-slate-600 backdrop-blur"
				>
					Static build ready for GitHub Pages
				</div>
			</div>
		</section>

		<section class="relative grid min-h-80 place-items-center">
			<div class="orb-one absolute top-4 right-12 h-72 w-72 rounded-full"></div>
			<div class="orb-two absolute bottom-8 left-4 h-56 w-56 rounded-full"></div>

			<div
				class="relative z-10 w-full max-w-sm rounded-[1.75rem] border border-white/70 bg-white/65 p-8 shadow-[0_24px_80px_rgba(23,32,51,0.16)] backdrop-blur-2xl"
			>
				<span class="mb-3 inline-block text-sm text-slate-500">Status</span>
				<strong class="block text-3xl leading-tight font-semibold text-slate-900 sm:text-4xl">
					Live and ready to customize
				</strong>
			</div>
		</section>
	</main>
</div>

<style>
	.bg-wash-one {
		background: radial-gradient(
			circle,
			color-mix(in srgb, var(--accent-2) 55%, transparent),
			transparent 70%
		);
	}

	.bg-wash-two {
		background: radial-gradient(
			circle,
			color-mix(in srgb, var(--accent) 38%, transparent),
			transparent 70%
		);
	}

	.orb-one,
	.orb-two {
		filter: blur(4px);
		animation: float 7s ease-in-out infinite;
	}

	.orb-one {
		background: linear-gradient(135deg, var(--accent), transparent);
	}

	.orb-two {
		background: linear-gradient(135deg, var(--accent-2), transparent);
		animation-delay: -2.5s;
	}

	@keyframes float {
		0%,
		100% {
			transform: translateY(0);
		}

		50% {
			transform: translateY(-18px);
		}
	}
</style>
