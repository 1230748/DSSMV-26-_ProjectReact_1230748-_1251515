async function askLLM(prompt) {
    throw new Error('LLM não configurado');
}

module.exports = { askLLM };