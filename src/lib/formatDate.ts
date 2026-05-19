/** Formatta una data ISO `YYYY-MM-DD` in italiano. */
export function formatItDate(isoDate: string): string {
	const d = new Date(`${isoDate}T12:00:00`);
	return new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
}
