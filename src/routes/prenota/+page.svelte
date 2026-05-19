<script lang="ts">
	type Occasion = 'drink' | 'aperitivo' | 'cena' | 'evento';

	let sent = $state(false);
	let occasion = $state<Occasion>('drink');

	function onSubmit(e: SubmitEvent) {
		e.preventDefault();
		sent = true;
	}
</script>

<svelte:head>
	<title>Prenota — Sun</title>
	<meta name="description" content="Richiedi un tavolo al Sun: cocktail, aperitivo o piccola cena, con conferma dal team." />
</svelte:head>

<div class="page">
	<header class="page-head">
		<p class="eyebrow">Prenotazioni</p>
		<h1 class="title">Prenota</h1>
		<p class="intro">
			Raccontaci cosa ti piacerebbe vivere: un drink al bancone, un aperitivo lungo o un tavolo per qualcosa in
			più. Ti rispondiamo noi, senza fretta, per capire disponibilità e atmosfera giusta.
		</p>
	</header>

	{#if sent}
		<div class="thanks" role="status">
			<h2 class="thanks-title">Grazie, abbiamo ricevuto la richiesta.</h2>
			<p class="thanks-text">
				Ti ricontatteremo a breve per confermare data, orario e disponibilità. Se preferisci, puoi anche
				scrivici direttamente da <a href="/contatti">Contatti</a>.
			</p>
			<button type="button" class="btn btn--ghost" onclick={() => (sent = false)}>Nuova richiesta</button>
		</div>
	{:else}
		<form class="form" onsubmit={onSubmit} aria-labelledby="form-title">
			<h2 id="form-title" class="sr-only">Modulo di prenotazione</h2>

			<div class="grid">
				<label class="field">
					<span class="label">Nome e cognome</span>
					<input class="input" name="name" type="text" autocomplete="name" required />
				</label>

				<label class="field">
					<span class="label">Email</span>
					<input class="input" name="email" type="email" autocomplete="email" required />
				</label>

				<label class="field">
					<span class="label">Telefono</span>
					<input class="input" name="phone" type="tel" autocomplete="tel" />
				</label>

				<label class="field">
					<span class="label">Data preferita</span>
					<input class="input" name="date" type="date" required />
				</label>

				<label class="field">
					<span class="label">Orario indicativo</span>
					<input class="input" name="time" type="time" />
				</label>

				<label class="field">
					<span class="label">Persone</span>
					<input class="input" name="guests" type="number" min="1" max="12" value="2" required />
				</label>

				<label class="field field--full">
					<span class="label">Tipo di serata</span>
					<select class="input" name="occasion" bind:value={occasion}>
						<option value="drink">Solo cocktail al bancone / in sala</option>
						<option value="aperitivo">Aperitivo con taglieri e piccola cucina</option>
						<option value="cena">Tavolo per restare a lungo</option>
						<option value="evento">Serata evento / ospite in carta</option>
					</select>
				</label>

				<label class="field field--full">
					<span class="label">Allergie o intolleranze</span>
					<input class="input" name="allergies" type="text" placeholder="Opzionale, ma ci aiuta ad accogliervi bene" />
				</label>

				<label class="field field--full">
					<span class="label">Messaggio</span>
					<textarea
						class="input input--area"
						name="message"
						rows="4"
						placeholder="Es. compleanno discreto, cena di lavoro, preferenza di bancone…"
					></textarea>
				</label>
			</div>

			<p class="fineprint">
				Inviando la richiesta accetti di essere ricontattato per confermare disponibilità e dettagli. Nessun
				dato sensibile dovrebbe restare solo nel browser in produzione: collega un endpoint sicuro o un
				servizio di prenotazione.
			</p>

			<button type="submit" class="btn btn--primary">Invia richiesta</button>
		</form>
	{/if}
</div>

<style>
	.page {
		max-width: 40rem;
		margin: 0 auto;
		padding: clamp(2.5rem, 6vw, 4rem) clamp(1.25rem, 4vw, 2rem) var(--space-section);
	}

	.page-head {
		margin-bottom: 2.25rem;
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

	.form {
		background: var(--color-bg-elevated);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		padding: 2rem clamp(1.25rem, 4vw, 2rem);
		box-shadow: var(--shadow-soft);
	}

	.grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.1rem 1.25rem;
	}

	@media (max-width: 640px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.field--full {
		grid-column: 1 / -1;
	}

	.label {
		font-size: 0.78rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: rgba(244, 232, 228, 0.75);
	}

	.input {
		font-family: var(--font-body);
		font-size: 1rem;
		color: var(--color-cream);
		background: rgba(12, 8, 9, 0.55);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-sm);
		padding: 0.75rem 0.85rem;
	}

	.input:focus {
		outline: none;
		border-color: rgba(232, 122, 106, 0.55);
		box-shadow: 0 0 0 1px rgba(232, 122, 106, 0.2);
	}

	.input--area {
		resize: vertical;
		min-height: 6rem;
	}

	.fineprint {
		margin: 1.25rem 0 1.5rem;
		font-size: 0.82rem;
		color: rgba(185, 164, 166, 0.75);
		line-height: 1.6;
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
		border: 1px solid transparent;
		cursor: pointer;
		font-family: var(--font-body);
		transition:
			background 0.2s ease,
			border-color 0.2s ease,
			color 0.2s ease;
	}

	.btn--primary {
		background: linear-gradient(120deg, var(--color-ember), var(--color-wine));
		color: var(--color-cream);
	}

	.btn--primary:hover {
		filter: brightness(1.06);
	}

	.btn--ghost {
		margin-top: 1rem;
		border-color: var(--color-border);
		color: var(--color-cream);
		background: transparent;
	}

	.btn--ghost:hover {
		border-color: rgba(232, 122, 106, 0.45);
		color: var(--color-glow);
	}

	.thanks {
		background: var(--color-bg-elevated);
		border: 1px solid rgba(232, 122, 106, 0.25);
		border-radius: var(--radius-lg);
		padding: 2rem clamp(1.25rem, 4vw, 2rem);
	}

	.thanks-title {
		margin: 0 0 0.75rem;
		font-family: var(--font-display);
		font-size: 1.5rem;
		font-weight: 500;
		color: var(--color-cream);
	}

	.thanks-text {
		margin: 0 0 1.25rem;
		color: var(--color-muted);
		line-height: 1.7;
	}
</style>
