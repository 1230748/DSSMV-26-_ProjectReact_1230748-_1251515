async function askLLM(prompt) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) throw new Error('GEMINI_API_KEY em falta');

    const model = process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
    const signal = AbortSignal.timeout(6000);   // um só limite para as duas tentativas

    for (let attempt = 1; attempt <= 2; attempt++) {
        const r = await fetch(url, {
            method: 'POST',
            headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
            signal
        });

        if (r.status === 503 && attempt === 1) {
            await new Promise((ok) => setTimeout(ok, 500));
            continue;
        }

        if (!r.ok) {
            throw new Error(`Gemini ${r.status}: ${(await r.text()).slice(0, 200)}`);
        }

        const data = await r.json();
        const parts = data.candidates?.[0]?.content?.parts || [];
        return parts.map((p) => p.text || '').join('');
    }
}

module.exports = { askLLM };