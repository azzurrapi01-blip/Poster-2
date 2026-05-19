<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import SunLogo from '$lib/components/SunLogo.svelte';

	let { children } = $props();

	const nav = [
		{ href: '/', label: 'Home' },
		{ href: '/menu', label: 'Menu' },
		{ href: '/eventi', label: 'Eventi' },
		{ href: '/prenota', label: 'Prenota' },
		{ href: '/contatti', label: 'Contatti' }
	] as const;

	let menuOpen = $state(false);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
	<link
		href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,400&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<div class="shell">
	<header class="header">
		<div class="header-inner">
			<a href="/" class="brand" aria-label="Sun — home">
				<SunLogo />
			</a>

			<button
				type="button"
				class="menu-toggle"
				aria-expanded={menuOpen}
				aria-controls="site-nav"
				onclick={() => (menuOpen = !menuOpen)}
			>
				{menuOpen ? 'Chiudi' : 'Menu'}
			</button>

			<nav id="site-nav" class="nav" class:nav--open={menuOpen} aria-label="Principale">
				<ul class="nav-list">
					{#each nav as item (item.href)}
						<li>
							<a class="nav-link" href={item.href} onclick={() => (menuOpen = false)}>{item.label}</a>
						</li>
					{/each}
				</ul>
			</nav>
		</div>
	</header>

	<main class="main">
		{@render children()}
	</main>

	<footer class="footer">
		<div class="footer-inner">
			<p class="footer-tag">Cocktail bar · Umbria</p>
			<p class="footer-note">
				Sun è un luogo raccolto: si beve bene, si mangia ancora meglio, con ingredienti e vini scelti con
				cura.
			</p>
			<p class="footer-meta">© {new Date().getFullYear()} Sun</p>
		</div>
	</footer>
</div>

<style>
	.shell {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	.header {
		position: sticky;
		top: 0;
		z-index: 40;
		backdrop-filter: blur(14px);
		background: linear-gradient(to bottom, rgba(12, 8, 9, 0.92), rgba(12, 8, 9, 0.72));
		border-bottom: 1px solid var(--color-border);
	}

	.header-inner {
		max-width: var(--content-max);
		margin: 0 auto;
		padding: 1rem clamp(1.25rem, 4vw, 2rem);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.brand {
		text-decoration: none;
	}

	.menu-toggle {
		display: none;
		font-family: var(--font-body);
		font-size: 0.85rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--color-cream);
		background: transparent;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-sm);
		padding: 0.55rem 0.9rem;
		cursor: pointer;
	}

	.menu-toggle:hover {
		border-color: rgba(232, 122, 106, 0.45);
		color: var(--color-glow);
	}

	.nav-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.5rem;
		justify-content: flex-end;
	}

	.nav-link {
		font-size: 0.82rem;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		text-decoration: none;
		color: var(--color-muted);
	}

	.nav-link:hover {
		color: var(--color-cream);
	}

	.main {
		flex: 1;
		width: 100%;
	}

	.footer {
		margin-top: auto;
		border-top: 1px solid var(--color-border);
		background: rgba(22, 16, 18, 0.6);
	}

	.footer-inner {
		max-width: var(--content-max);
		margin: 0 auto;
		padding: 2.5rem clamp(1.25rem, 4vw, 2rem) 3rem;
		text-align: center;
	}

	.footer-tag {
		font-family: var(--font-display);
		font-size: 1.25rem;
		margin: 0 0 0.75rem;
		color: var(--color-glow);
		letter-spacing: 0.08em;
	}

	.footer-note {
		margin: 0 auto 1.25rem;
		max-width: 36rem;
		color: var(--color-muted);
		font-size: 0.95rem;
		line-height: 1.7;
	}

	.footer-meta {
		margin: 0;
		font-size: 0.75rem;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: rgba(185, 164, 166, 0.65);
	}

	@media (max-width: 720px) {
		.menu-toggle {
			display: inline-flex;
		}

		.nav {
			position: absolute;
			left: 0;
			right: 0;
			top: 100%;
			background: rgba(12, 8, 9, 0.98);
			border-bottom: 1px solid var(--color-border);
			max-height: 0;
			overflow: hidden;
			opacity: 0;
			pointer-events: none;
			transition:
				max-height 0.35s ease,
				opacity 0.25s ease;
		}

		.nav--open {
			max-height: 320px;
			opacity: 1;
			pointer-events: auto;
		}

		.nav-list {
			flex-direction: column;
			padding: 1rem 1.25rem 1.5rem;
			gap: 0.5rem;
		}
	}
</style>
