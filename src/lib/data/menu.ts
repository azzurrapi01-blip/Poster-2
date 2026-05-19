export type MenuItem = { name: string; note: string; price?: string };

export type MenuSection = {
	id: string;
	title: string;
	intro?: string;
	items: MenuItem[];
};

export const cocktailSections: MenuSection[] = [
	{
		id: 'firma',
		title: 'Firma Sun',
		intro: 'Cocktail pensati per equilibrio, profondità e bevibilità — niente esibizione fine a se stessa.',
		items: [
			{ name: 'Rosso di sera', note: 'Vermouth umbro, bitter agrumato, scorza d’arancia candita.', price: '14 €' },
			{ name: 'Nebbia sul clitunno', note: 'Gin botanico, shiso, cordiale di mela verde, acidità delicata.', price: '15 €' },
			{ name: 'Seta e pepe', note: 'Tequila affinata, pepe rosa, cocco tostato, sale integrale.', price: '15 €' }
		]
	},
	{
		id: 'classici',
		title: 'Classici rivisti',
		items: [
			{ name: 'Negroni “lento”', note: 'Infusione leggera di erbe mediterranee, ghiaccio grande.', price: '12 €' },
			{ name: 'Sour del contadino', note: 'Whisky morbido, limone, albume opzionale, nota di miele millefiori.', price: '13 €' }
		]
	}
];

export const wineSections: MenuSection[] = [
	{
		id: 'umbria',
		title: 'Umbria',
		intro: 'Piccole cantine, vini che raccontano collina e pietra.',
		items: [
			{ name: 'Bianco — collina calcarea', note: 'Calice / bottiglia su richiesta.', price: '9 € / 38 €' },
			{ name: 'Rosso — struttura gentile', note: 'Calice / bottiglia su richiesta.', price: '10 € / 42 €' },
			{ name: 'Bollicina metodo classico', note: 'Selezione rotazionale.', price: '12 €' }
		]
	},
	{
		id: 'altrove',
		title: 'Oltre confine',
		items: [
			{ name: 'Champagne & metodo classico', note: 'Carta breve, aggiornata spesso.', price: 'su richiesta' },
			{ name: 'Bianchi e rossi “da conversazione”', note: 'Etichette curate, servizio a temperatura giusta.', price: 'su richiesta' }
		]
	}
];

export const otherSections: MenuSection[] = [
	{
		id: 'birre-analcolici',
		title: 'Birre & analcolici',
		items: [
			{ name: 'Birra artigianale locale', note: 'Luppolo contenuto, finale pulito.', price: '6 €' },
			{ name: 'Crodino / analcolici da miscelazione', note: 'Serviti con agrumi e erbe fresche.', price: '6 €' }
		]
	},
	{
		id: 'cucina-leggera',
		title: 'Piccola cucina',
		items: [
			{ name: 'Tagliere stagionale', note: 'Salumi affinati, formaggi, mostarde leggere.', price: '18 €' },
			{ name: 'Cicchetti caldi', note: 'Due passaggi in carta, cambiano con la stagione.', price: '12 €' }
		]
	}
];

/** Mini sottosezione: territorio umbro in aperitivo. */
export const umbriaAperitivo: MenuSection = {
	id: 'umbria-aperitivo',
	title: 'Umbria in aperitivo',
	intro:
		'Un angolo dedicato al territorio: produttori piccoli, lavorazioni lente e sapori che profumano di collina. Non è folklore — è gusto, scelto con cura.',
	items: [
		{ name: 'Lenticchie di Castelluccio', note: 'Crema morbida, olio nuovo, erbe fini.', price: '8 €' },
		{ name: 'Norcineria affinata', note: 'Taglio sottile, pane caldo, mostarda di mele umbre.', price: '14 €' },
		{ name: 'Formaggi di malga e grotta', note: 'Miele locale, noci tostate, accompagnamento discreto.', price: '16 €' }
	]
};
