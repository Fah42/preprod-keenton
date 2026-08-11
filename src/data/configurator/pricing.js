
export const PRA_OPTIONS = [
	{
		value: 'standard',
		label: 'PRA standard',
		subtitle: 'RPO/RTO 12 à 48h selon config',
		delta: { min: 0, max: 0 },
		price: 'Inclus',
	},
	{
		value: 'renforce',
		label: 'PRA renforcé',
		subtitle: 'RPO/RTO réduits, réplication prioritaire',
		delta: { min: 0, max: 0 },
		price: 'Sur devis',
	},
];

export const INFOGERANCE_OPTIONS = [
	{
		value: 'autonome',
		label: 'Autonome',
		subtitle: 'Vous administrez le serveur',
		delta: { min: 0, max: 0 },
		price: 'Inclus',
	},
	{
		value: 'heures-ouvrees',
		label: 'Heures ouvrées',
		subtitle: 'Lun-Ven, 9h-19h',
		delta: { min: 0, max: 0 },
		price: 'Inclus',
	},
	{
		value: 'astreinte-24-7',
		label: 'Astreinte 24h/7j',
		subtitle: 'Intervention < 1h',
		delta: { min: 0, max: 0 },
		price: 'Sur devis',
	},
];

export const SAUVEGARDES_OPTIONS = [
	{ value: 'aucune', label: 'Aucune', subtitle: 'Sans sauvegarde', delta: { min: 0, max: 0 }, price: 'Inclus' },
	{
		value: 'essentiel',
		label: 'Essentiel',
		subtitle: '1×/jour · 7j',
		delta: { min: 10, max: 10 },
		price: '+10 €/mois',
	},
	{
		value: 'standard',
		label: 'Standard',
		subtitle: '1×/jour · 30j',
		delta: { min: 30, max: 30 },
		price: '+30 €/mois',
	},
	{
		value: 'securise',
		label: 'Sécurisé',
		subtitle: '1×/jour · 30j · 2 DC',
		delta: { min: 60, max: 60 },
		price: '+60 €/mois',
	},
	{
		value: 'maximum',
		label: 'Maximum',
		subtitle: '3×/jour · 30j · 2 DC',
		delta: { min: 90, max: 90 },
		price: '+90 €/mois',
	},
];

export const VM_CPU_RATE = 10.72;
export const VM_RAM_RATE = 7.47;
export const VM_DISK_RATE = 0.22;
export const VM_BASE_FEE = 90.38;
export const VM_ESTIMATE_MARGIN = 17;

export function computeVmPrice(cpu, ramGo, storageGo) {
	return VM_BASE_FEE + VM_CPU_RATE * cpu + VM_RAM_RATE * ramGo + VM_DISK_RATE * storageGo;
}

function sumDeltas(...deltas) {
	return deltas.reduce(
		(acc, d) => ({ min: acc.min + (d?.min ?? 0), max: acc.max + (d?.max ?? 0) }),
		{ min: 0, max: 0 }
	);
}

function findOption(options, value) {
	return options.find((o) => o.value === value) ?? options[0];
}

export function computeEstimate(categorySlug, answers) {
	switch (categorySlug) {
		case 'hebergement-cloud': {
			const sauvegardes = findOption(SAUVEGARDES_OPTIONS, answers.sauvegardes);
			const point =
				computeVmPrice(answers.cpu ?? 4, answers.ram ?? 8, answers.storage ?? 50) +
				(sauvegardes.delta.min ?? 0);
			return {
				min: Math.max(0, point - VM_ESTIMATE_MARGIN),
				max: point + VM_ESTIMATE_MARGIN,
				currency: 'EUR',
			};
		}
		case 'cybersecurite': {
			const sauvegardes = findOption(SAUVEGARDES_OPTIONS, answers.sauvegardes);
			return { ...sauvegardes.delta, currency: 'EUR' };
		}
		case 'infogerance': {
			const infogerance = findOption(INFOGERANCE_OPTIONS, answers.infogerance ?? 'heures-ouvrees');
			const sauvegardes = findOption(SAUVEGARDES_OPTIONS, answers.sauvegardes);
			const total = sumDeltas(infogerance.delta, sauvegardes.delta);
			return { ...total, currency: 'EUR' };
		}
		default:
			return null;
	}
}
