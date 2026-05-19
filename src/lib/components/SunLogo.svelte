<script lang="ts">
	/** Logo testuale minimale: sostituisci con SVG definitivo quando pronto. */
	let { class: className = '' }: { class?: string } = $props();
</script>

<div class="sun-logo {className}" aria-hidden="true">
	<span class="mark">☼</span>
	<span class="word">Sun</span>
</div>

<style>
	.sun-logo {
		display: inline-flex;
		align-items: baseline;
		gap: 0.35rem;
		font-family: var(--font-display);
		font-weight: 500;
		letter-spacing: 0.28em;
		text-transform: uppercase;
		font-size: 1.1rem;
		color: var(--color-cream);
	}

	.mark {
		font-size: 1.35rem;
		line-height: 1;
		background: linear-gradient(135deg, var(--color-glow), var(--color-wine));
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
		filter: drop-shadow(0 0 18px rgba(232, 122, 106, 0.35));
	}

	.word {
		letter-spacing: 0.42em;
	}
</style>
