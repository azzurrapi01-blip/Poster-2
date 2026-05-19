<script lang="ts">
	import { cocktailSections, wineSections, otherSections, umbriaAperitivo } from '$lib/data/menu';
</script>

<svelte:head>
	<title>Menu — Sun</title>
	<meta name="description" content="Cocktail, vini, piccola cucina e angolo umbro in aperitivo al Sun." />
</svelte:head>

<div class="page">
	<header class="page-head">
		<p class="eyebrow">Carta</p>
		<h1 class="title">Menu</h1>
		<p class="intro">
			Una carta che respira stagione: drink essenziali, vini raccontati con misura e qualcosa da mangiare che
			non ruba la scena al bicchiere.
		</p>
	</header>

	<section class="block" id="cocktail" aria-labelledby="cocktail-title">
		<h2 id="cocktail-title" class="block-title">Cocktail</h2>
		{#each cocktailSections as section (section.id)}
			<article class="sub">
				<h3 class="sub-title">{section.title}</h3>
				{#if section.intro}
					<p class="sub-intro">{section.intro}</p>
				{/if}
				<ul class="items">
					{#each section.items as item (item.name)}
						<li class="item">
							<div class="item-head">
								<span class="item-name">{item.name}</span>
								{#if item.price}
									<span class="item-price">{item.price}</span>
								{/if}
							</div>
							<p class="item-note">{item.note}</p>
						</li>
					{/each}
				</ul>
			</article>
		{/each}
	</section>

	<section class="block" id="vini" aria-labelledby="vini-title">
		<h2 id="vini-title" class="block-title">Vini</h2>
		{#each wineSections as section (section.id)}
			<article class="sub">
				<h3 class="sub-title">{section.title}</h3>
				{#if section.intro}
					<p class="sub-intro">{section.intro}</p>
				{/if}
				<ul class="items">
					{#each section.items as item (item.name)}
						<li class="item">
							<div class="item-head">
								<span class="item-name">{item.name}</span>
								{#if item.price}
									<span class="item-price">{item.price}</span>
								{/if}
							</div>
							<p class="item-note">{item.note}</p>
						</li>
					{/each}
				</ul>
			</article>
		{/each}
	</section>

	<section class="umbria" id="umbria" aria-labelledby="umbria-title">
		<div class="umbria-inner">
			<p class="eyebrow umbria-eyebrow">Terroir</p>
			<h2 id="umbria-title" class="umbria-title">{umbriaAperitivo.title}</h2>
			{#if umbriaAperitivo.intro}
				<p class="umbria-intro">{umbriaAperitivo.intro}</p>
			{/if}
			<ul class="items items--tight">
				{#each umbriaAperitivo.items as item (item.name)}
					<li class="item">
						<div class="item-head">
							<span class="item-name">{item.name}</span>
							{#if item.price}
								<span class="item-price">{item.price}</span>
							{/if}
						</div>
						<p class="item-note">{item.note}</p>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<section class="block" id="altro" aria-labelledby="altro-title">
		<h2 id="altro-title" class="block-title">Altro in carta</h2>
		{#each otherSections as section (section.id)}
			<article class="sub">
				<h3 class="sub-title">{section.title}</h3>
				{#if section.intro}
					<p class="sub-intro">{section.intro}</p>
				{/if}
				<ul class="items">
					{#each section.items as item (item.name)}
						<li class="item">
							<div class="item-head">
								<span class="item-name">{item.name}</span>
								{#if item.price}
									<span class="item-price">{item.price}</span>
								{/if}
							</div>
							<p class="item-note">{item.note}</p>
						</li>
					{/each}
				</ul>
			</article>
		{/each}
	</section>

	<p class="footnote">
		Allergeni e intolleranze: il team in sala è a disposizione. I prezzi sono indicativi e possono variare con
		la stagionalità degli ingredienti.
	</p>
</div>

<style>
	.page {
		max-width: var(--content-max);
		margin: 0 auto;
		padding: clamp(2.5rem, 6vw, 4rem) clamp(1.25rem, 4vw, 2rem) var(--space-section);
	}

	.page-head {
		max-width: 38rem;
		margin-bottom: 2.75rem;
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
	}

	.block {
		margin-bottom: 3rem;
		scroll-margin-top: 5.5rem;
	}

	.block-title {
		margin: 0 0 1.5rem;
		font-family: var(--font-display);
		font-size: 1.65rem;
		font-weight: 500;
		color: var(--color-glow);
	}

	.sub {
		margin-bottom: 2rem;
		padding-bottom: 2rem;
		border-bottom: 1px solid var(--color-border);
	}

	.sub:last-child {
		border-bottom: none;
		padding-bottom: 0;
		margin-bottom: 0;
	}

	.sub-title {
		margin: 0 0 0.5rem;
		font-size: 1.05rem;
		letter-spacing: 0.06em;
		color: var(--color-cream);
	}

	.sub-intro {
		margin: 0 0 1.25rem;
		color: var(--color-muted);
		font-size: 0.95rem;
		max-width: 40rem;
	}

	.items {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 1.25rem;
	}

	.items--tight {
		gap: 1rem;
	}

	.item-head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 0.35rem;
	}

	.item-name {
		font-weight: 500;
		color: var(--color-cream);
	}

	.item-price {
		font-size: 0.85rem;
		letter-spacing: 0.06em;
		color: var(--color-glow);
		white-space: nowrap;
	}

	.item-note {
		margin: 0;
		font-size: 0.92rem;
		color: var(--color-muted);
	}

	.umbria {
		margin: 3rem 0;
		border-radius: var(--radius-lg);
		border: 1px solid rgba(232, 122, 106, 0.22);
		background: linear-gradient(145deg, rgba(107, 28, 46, 0.35), rgba(12, 8, 9, 0.2));
		box-shadow: var(--shadow-soft);
		scroll-margin-top: 5.5rem;
	}

	.umbria-inner {
		padding: 2rem clamp(1.25rem, 4vw, 2.25rem);
	}

	.umbria-eyebrow {
		color: var(--color-glow);
	}

	.umbria-title {
		margin: 0 0 0.75rem;
		font-family: var(--font-display);
		font-size: clamp(1.6rem, 3vw, 2rem);
		font-weight: 500;
		color: var(--color-cream);
	}

	.umbria-intro {
		margin: 0 0 1.5rem;
		max-width: 40rem;
		color: rgba(244, 232, 228, 0.82);
		font-size: 1rem;
		line-height: 1.7;
	}

	.footnote {
		margin: 2.5rem 0 0;
		font-size: 0.85rem;
		color: rgba(185, 164, 166, 0.75);
		max-width: 36rem;
	}
</style>
