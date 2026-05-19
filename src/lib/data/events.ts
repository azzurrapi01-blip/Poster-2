export type EventKind = 'sommelier' | 'bartender' | 'vinile';

export type VenueEvent = {
	id: string;
	kind: EventKind;
	title: string;
	date: string;
	blurb: string;
	past: boolean;
};

export const eventKindLabels: Record<EventKind, string> = {
	sommelier: 'Degustazioni & sommelier',
	bartender: 'Guest shift & mixology',
	vinile: 'Vinile & musica curata'
};

/** Contenuti dimostrativi: sostituisci date e testi con quelli reali. */
export const events: VenueEvent[] = [
	{
		id: 'e1',
		kind: 'sommelier',
		title: 'Montefalco in quattro calici',
		date: '2026-06-14',
		blurb:
			'Una serata intima con assaggi guidati su sagrantino e bianchi umbri, raccontati con calma e precisione.',
		past: false
	},
	{
		id: 'e2',
		kind: 'bartender',
		title: 'Ospite di sala: firma su tre drink',
		date: '2026-06-28',
		blurb:
			'Menu ridotto in carta, ingredienti stagionali e un dialogo aperto tra sala e bancone — senza fretta.',
		past: false
	},
	{
		id: 'e3',
		kind: 'vinile',
		title: 'Jazz e rosso profondo',
		date: '2026-07-05',
		blurb:
			'Selezione in vinile, volume contenuto: musica che accompagna, non copre le conversazioni.',
		past: false
	},
	{
		id: 'e4',
		kind: 'sommelier',
		title: 'Bollicine dell’Italia centrale',
		date: '2026-03-08',
		blurb: 'Percorso su metodo classico e refermentation in bottiglia, con piccoli abbinamenti salati.',
		past: true
	},
	{
		id: 'e5',
		kind: 'bartender',
		title: 'Erbe amare e agrumi umbri',
		date: '2026-04-12',
		blurb: 'Serata dedicata agli amari gentili e alle scorze candite, in equilibrio con distillati selezionati.',
		past: true
	},
	{
		id: 'e6',
		kind: 'vinile',
		title: 'Soul notturno, groove leggero',
		date: '2026-05-02',
		blurb: 'Una delle nostre prime notti in vinile: calore analogico e ritmo misurato fino a tardi.',
		past: true
	}
];
