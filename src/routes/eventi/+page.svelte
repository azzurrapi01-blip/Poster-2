<script lang="ts">
	import { events, eventKindLabels, type EventKind } from '$lib/data/events';
	import { formatItDate } from '$lib/formatDate';

	const kinds: EventKind[] = ['sommelier', 'bartender', 'vinile'];

	function upcoming(kind: EventKind) {
		return events.filter((e) => e.kind === kind && !e.past);
	}

	function past(kind: EventKind) {
		return events.filter((e) => e.kind === kind && e.past);
	}
</script>

<svelte:head>
	<title>Eventi — Sun</title>
	<meta
		name="description"
		content="Degustazioni con sommelier, guest bartender e serate in vinile al Sun: calendario e archivio."
	/>
</svelte:head>

<div class="page">
	<header class="page-head">
		<p class="eyebrow">Calendario</p>
		<h1 class="title">Eventi</h1>
		<p class="intro">
			Tre filoni distinti, stessa filosofia: posti contenuti, cura dei dettagli, ospitalità calda ma mai
			ostentata. Non facciamo “notte per tutti”: preferiamo chi ha voglia di ascoltare e assaggiare con calma.
		</p>
	</header>

	{#each kinds as kind (kind)}
		<section class="kind" aria-labelledby={'title-' + kind}>
			<h2 id={'title-' + kind} class="kind-title">{eventKindLabels[kind]}</h2>

			<div class="columns">
				<div class="column">
					<h3 class="column-title">Prossimi appuntamenti</h3>
					{#if upcoming(kind).length === 0}
						<p class="empty">Al momento non ci sono date pubblicate in questa categoria. Scrivici: a volte
							aggiungiamo ospiti all’ultimo, con discrezione.</p>
					{:else}
						<ul class="list">
							{#each upcoming(kind) as ev (ev.id)}
								<li class="card">
									<p class="card-date">{formatItDate(ev.date)}</p>
									<p class="card-title">{ev.title}</p>
									<p class="card-blurb">{ev.blurb}</p>
								</li>
							{/each}
						</ul>
					{/if}
				</div>

				<div class="column">
					<h3 class="column-title">Appuntamenti passati</h3>
					{#if past(kind).length === 0}
						<p class="empty">L’archivio per questa sezione arriverà presto.</p>
					{:else}
						<ul class="list list--past">
							{#each past(kind) as ev (ev.id)}
								<li class="card card--past">
									<p class="card-date">{formatItDate(ev.date)}</p>
									<p class="card-title">{ev.title}</p>
									<p class="card-blurb">{ev.blurb}</p>
								</li>
							{/each}
						</ul>
					{/if}
				</div>
			</div>
		</section>
	{/each}

	<p class="note">
		Per inviti riservati o piccoli gruppi, scrivici da <a href="/contatti">Contatti</a> — rispondiamo con
		tempo e attenzione.
	</p>
</div>

<style>
	.page {
		max-width: var(--content-max);
		margin: 0 auto;
		padding: clamp(2.5rem, 6vw, 4rem) clamp(1.25rem, 4vw, 2rem) var(--space-section);
	}

	.page-head {
		max-width: 44rem;
		margin-bottom: 3rem;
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

	.kind {
		margin-bottom: 3.5rem;
		padding-bottom: 3rem;
		border-bottom: 1px solid var(--color-border);
	}

	.kind:last-of-type {
		border-bottom: none;
		padding-bottom: 0;
	}

	.kind-title {
		margin: 0 0 1.75rem;
		font-family: var(--font-display);
		font-size: clamp(1.5rem, 2.8vw, 1.85rem);
		font-weight: 500;
		color: var(--color-glow);
		letter-spacing: 0.02em;
	}

	.columns {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.75rem;
		align-items: start;
	}

	@media (max-width: 820px) {
		.columns {
			grid-template-columns: 1fr;
		}
	}

	.column-title {
		margin: 0 0 1rem;
		font-size: 0.78rem;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: rgba(244, 232, 228, 0.72);
	}

	.list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.card {
		background: var(--color-bg-elevated);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		padding: 1.15rem 1.2rem;
	}

	.card--past {
		opacity: 0.78;
	}

	.card-date {
		margin: 0 0 0.35rem;
		font-size: 0.75rem;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--color-glow);
	}

	.card-title {
		margin: 0 0 0.45rem;
		font-weight: 500;
		color: var(--color-cream);
	}

	.card-blurb {
		margin: 0;
		font-size: 0.92rem;
		color: var(--color-muted);
		line-height: 1.6;
	}

	.empty {
		margin: 0;
		font-size: 0.95rem;
		color: var(--color-muted);
		line-height: 1.65;
	}

	.note {
		margin: 2rem 0 0;
		max-width: 36rem;
		color: rgba(185, 164, 166, 0.85);
		font-size: 0.95rem;
	}
</style>
