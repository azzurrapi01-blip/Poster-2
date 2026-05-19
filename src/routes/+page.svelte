<script lang="ts">
	import SunLogo from '$lib/components/SunLogo.svelte';
</script>

<svelte:head>
	<title>Sun — cocktail bar</title>
	<meta
		name="description"
		content="Sun: cocktail bar elegante in stile techno-minimal, vini e cucina umbra, eventi curati e musica in vinile."
	/>
</svelte:head>

<section class="hero">
	<div class="hero-glow" aria-hidden="true"></div>
	<div class="hero-inner">
		<p class="eyebrow">Perugia · cocktail &amp; vino</p>
		<h1 class="title">
			<span class="title-logo"><SunLogo /></span>
			<span class="title-line">dove la sera prende tempo.</span>
		</h1>
		<p class="lead">
			Qui il calore non è chiasso: è servizio attento, drink equilibrati e piccola cucina che profuma di
			territorio. Un locale raccolto, per chi ama il bel bicchiere e la conversazione.
		</p>
		<div class="cta">
			<a class="btn btn--primary" href="/prenota">Prenota un tavolo</a>
			<a class="btn btn--ghost" href="/menu">Scopri il menu</a>
		</div>
	</div>
</section>

<section class="band">
	<div class="band-inner">
		<div class="card">
			<h2>Cocktail selezionati</h2>
			<p>
				Ricette essenziali, agrumi, erbe e bitter scelti con piglio gentile. Niente eccessi: solo sapori
				chiarissimi in bicchiere.
			</p>
			<a href="/menu#cocktail">Vai ai cocktail</a>
		</div>
		<div class="card">
			<h2>Vini che accompagnano</h2>
			<p>
				Umbria in calice, etichette curate altrove. Il vino resta al centro: temperatura giusta, calici
				adeguati, parole quando servono.
			</p>
			<a href="/menu#vini">Vai ai vini</a>
		</div>
		<div class="card">
			<h2>Eventi misurati</h2>
			<p>
				Degustazioni con sommelier, guest dietro al bancone, serate in vinile con DJ che sanno tenere il
				volume — sempre con gusto.
			</p>
			<a href="/eventi">Prossimi appuntamenti</a>
		</div>
	</div>
</section>

<section class="closing">
	<div class="closing-inner">
		<blockquote class="quote">
			“Mangiare ancora meglio che bere” non è uno slogan: è la nostra idea di ospitalità — locale, stagionale,
			mai urlato.
		</blockquote>
		<a class="btn btn--ghost" href="/contatti">Contatti &amp; orari</a>
	</div>
</section>

<style>
	.hero {
		position: relative;
		padding: clamp(3.5rem, 10vw, 7rem) clamp(1.25rem, 4vw, 2rem) var(--space-section);
		overflow: hidden;
	}

	.hero-glow {
		position: absolute;
		inset: -20% -10% auto;
		height: 70%;
		background: radial-gradient(closest-side, rgba(107, 28, 46, 0.45), transparent 70%);
		pointer-events: none;
	}

	.hero-inner {
		position: relative;
		max-width: 42rem;
	}

	.eyebrow {
		margin: 0 0 1rem;
		font-size: 0.78rem;
		letter-spacing: 0.28em;
		text-transform: uppercase;
		color: var(--color-muted);
	}

	.title {
		margin: 0 0 1.25rem;
		font-family: var(--font-display);
		font-weight: 400;
		font-size: clamp(2.35rem, 5vw, 3.35rem);
		line-height: 1.15;
		color: var(--color-cream);
	}

	.title-logo {
		display: block;
		margin-bottom: 0.75rem;
	}

	.title-logo :global(.sun-logo) {
		font-size: 1.5rem;
	}

	.title-line {
		display: block;
		font-style: italic;
		color: rgba(244, 232, 228, 0.88);
	}

	.lead {
		margin: 0 0 2rem;
		font-size: 1.08rem;
		color: var(--color-muted);
		max-width: 36rem;
	}

	.cta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0.85rem 1.35rem;
		border-radius: 999px;
		font-size: 0.82rem;
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		text-decoration: none;
		border: 1px solid transparent;
		transition:
			background 0.2s ease,
			border-color 0.2s ease,
			color 0.2s ease;
	}

	.btn--primary {
		background: linear-gradient(120deg, var(--color-ember), var(--color-wine));
		color: var(--color-cream);
		box-shadow: var(--shadow-soft);
	}

	.btn--primary:hover {
		filter: brightness(1.06);
		color: #fff;
	}

	.btn--ghost {
		border-color: var(--color-border);
		color: var(--color-cream);
		background: rgba(31, 21, 24, 0.35);
	}

	.btn--ghost:hover {
		border-color: rgba(232, 122, 106, 0.45);
		color: var(--color-glow);
	}

	.band {
		padding: 0 clamp(1.25rem, 4vw, 2rem) var(--space-section);
	}

	.band-inner {
		max-width: var(--content-max);
		margin: 0 auto;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.25rem;
	}

	@media (max-width: 900px) {
		.band-inner {
			grid-template-columns: 1fr;
		}
	}

	.card {
		background: var(--color-bg-elevated);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		padding: 1.75rem 1.5rem;
		box-shadow: 0 18px 50px rgba(0, 0, 0, 0.25);
	}

	.card h2 {
		margin: 0 0 0.75rem;
		font-family: var(--font-display);
		font-size: 1.45rem;
		font-weight: 500;
		color: var(--color-cream);
	}

	.card p {
		margin: 0 0 1.25rem;
		color: var(--color-muted);
		font-size: 0.95rem;
	}

	.card a {
		font-size: 0.8rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		text-decoration: none;
		color: var(--color-glow);
	}

	.card a:hover {
		color: var(--color-cream);
	}

	.closing {
		padding: 0 clamp(1.25rem, 4vw, 2rem) var(--space-section);
	}

	.closing-inner {
		max-width: 40rem;
		margin: 0 auto;
		text-align: center;
	}

	.quote {
		margin: 0 0 1.75rem;
		font-family: var(--font-display);
		font-size: clamp(1.35rem, 3vw, 1.65rem);
		font-style: italic;
		line-height: 1.55;
		color: rgba(244, 232, 228, 0.9);
	}
</style>
