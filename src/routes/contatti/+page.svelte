<svelte:head>
	<title>Contatti — Sun</title>
	<meta name="description" content="Orari, indirizzo e contatti del Sun cocktail bar." />
</svelte:head>

<div class="page">
	<header class="page-head">
		<p class="eyebrow">Sun</p>
		<h1 class="title">Contatti</h1>
		<p class="intro">
			Siamo nel cuore di Perugia, in una sala raccolta dove la musica resta sotto voce e il bicchiere fa da
			padrone. Sostituisci i recapiti qui sotto con quelli reali del locale.
		</p>
	</header>

	<div class="grid">
		<section class="card" aria-labelledby="where">
			<h2 id="where" class="card-title">Dove siamo</h2>
			<p class="card-text">
				Via dell’Esempio, 12<br />
				06121 Perugia (PG)<br />
				Italia
			</p>
			<a class="map-link" href="https://www.openstreetmap.org/search?query=Perugia%2C%20Italy"
				>Apri mappa (placeholder)</a
			>
		</section>

		<section class="card" aria-labelledby="when">
			<h2 id="when" class="card-title">Orari</h2>
			<dl class="hours">
				<div class="row">
					<dt>Mar — gio</dt>
					<dd>18:00 — 01:00</dd>
				</div>
				<div class="row">
					<dt>Ven — sab</dt>
					<dd>18:00 — 02:00</dd>
				</div>
				<div class="row">
					<dt>Domenica</dt>
					<dd>18:00 — 00:30</dd>
				</div>
				<div class="row">
					<dt>Lunedì</dt>
					<dd>Chiuso</dd>
				</div>
			</dl>
		</section>

		<section class="card card--wide" aria-labelledby="reach">
			<h2 id="reach" class="card-title">Scrivici</h2>
			<p class="card-text">
				<strong>Telefono:</strong>
				<a href="tel:+390755555555">+39 075 555 55 55</a><br />
				<strong>Email:</strong>
				<a href="mailto:ciao@sunperugia.it">ciao@sunperugia.it</a><br />
				<strong>Instagram:</strong>
				<a href="https://www.instagram.com/">@sunperugia</a> (placeholder)
			</p>
			<p class="hint">Per prenotazioni usa anche il <a href="/prenota">modulo dedicato</a>.</p>
		</section>
	</div>
</div>

<style>
	.page {
		max-width: var(--content-max);
		margin: 0 auto;
		padding: clamp(2.5rem, 6vw, 4rem) clamp(1.25rem, 4vw, 2rem) var(--space-section);
	}

	.page-head {
		max-width: 40rem;
		margin-bottom: 2.5rem;
	}

	.eyebrow {
		margin: 0 0 0.75rem;
		font-size: 0.78rem;
		letter-spacing: 0.28em;
		text-transform: uppercase;
		color: var(--color-muted);
	}

	.title {
		margin: 0 0 1rem;
		font-family: var(--font-display);
		font-size: clamp(2.2rem, 4vw, 2.85rem);
		font-weight: 400;
		color: var(--color-cream);
	}

	.intro {
		margin: 0;
		color: var(--color-muted);
		font-size: 1.05rem;
		line-height: 1.75;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.25rem;
	}

	@media (max-width: 720px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}

	.card {
		background: var(--color-bg-elevated);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		padding: 1.75rem 1.5rem;
	}

	.card--wide {
		grid-column: 1 / -1;
	}

	.card-title {
		margin: 0 0 1rem;
		font-family: var(--font-display);
		font-size: 1.35rem;
		font-weight: 500;
		color: var(--color-glow);
	}

	.card-text {
		margin: 0;
		color: var(--color-muted);
		line-height: 1.75;
	}

	.map-link {
		display: inline-block;
		margin-top: 1rem;
		font-size: 0.82rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		text-decoration: none;
		color: var(--color-glow);
	}

	.map-link:hover {
		color: var(--color-cream);
	}

	.hours {
		margin: 0;
	}

	.row {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.5rem 0;
		border-bottom: 1px solid var(--color-border);
		font-size: 0.95rem;
	}

	.row:last-child {
		border-bottom: none;
	}

	dt {
		color: rgba(244, 232, 228, 0.78);
	}

	dd {
		margin: 0;
		color: var(--color-muted);
		text-align: right;
	}

	.hint {
		margin: 1.25rem 0 0;
		font-size: 0.92rem;
		color: rgba(185, 164, 166, 0.85);
	}
</style>
