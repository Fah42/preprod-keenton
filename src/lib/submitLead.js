const TIMEOUT_MS = 10000;

export async function submitConfiguratorLead(payload) {
	const url = import.meta.env.PUBLIC_N8N_CONFIGURATOR_WEBHOOK_URL;

	if (!url) {
		return { ok: false, reason: 'not-configured' };
	}

	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

	try {
		const response = await fetch(url, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(payload),
			signal: controller.signal,
		});

		if (!response.ok) {
			return { ok: false, reason: 'http', status: response.status };
		}

		return { ok: true };
	} catch {
		return { ok: false, reason: 'network' };
	} finally {
		clearTimeout(timeout);
	}
}
