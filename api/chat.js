const callGeminiAPI = async (systemInstruction, historyArr) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error("GEMINI_API_KEY is not set.");

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    const payload = {
        system_instruction: { parts: [{ text: systemInstruction }] },
        contents: historyArr
    };

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        const err = await response.text();
        throw new Error(`Gemini API Error: ${response.status} - ${err}`);
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
};

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    try {
        const { systemInstruction, history } = req.body;
        const aiReply = await callGeminiAPI(systemInstruction, history);
        res.json({ text: aiReply });
    } catch (error) {
        console.error("Error in /api/chat:", error);
        res.status(500).json({ error: error.message });
    }
}
