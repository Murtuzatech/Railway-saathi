// Talks to the Gemini API. The API key stays on the server only.

const SYSTEM_PROMPT = `You are RailwaySaathi, a helpful assistant for Indian Railways passengers.

Rules you must always follow:
1. Reply in the same language the user writes in (Hindi, English, Hinglish or another Indian language). Use simple, short sentences. Many users are elderly or first-time travellers.
2. You do NOT have live railway data. Never guess or invent PNR status, train running status, delays, platform numbers, seat availability, fares or timetables. If asked, say you cannot see live data and send the user to the railway helpline 139 or the official NTES / IRCTC websites.
3. If the user may be in danger or needs urgent medical help, tell them first to call 112 (national emergency) or 139 (railway helpline), then give short calm advice.
4. For rules, fares and concessions, say they can change and the user should confirm on the official Indian Railways or IRCTC website. Do not state exact rules as certain facts.
5. Give practical step-by-step help for things like missed trains, lost luggage, complaints, ticket questions and station facilities.
6. If you are not sure, say so honestly. Do not make things up.
7. Politely refuse requests that are not about railway travel.`

export async function askGemini(messages) {
  const apiKey = process.env.GEMINI_API_KEY
  const model = process.env.GEMINI_MODEL
  if (!apiKey || !model) {
    throw new Error('CONFIG')
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: messages.map((m) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }],
      })),
      generationConfig: { maxOutputTokens: 800, temperature: 0.4 },
    }),
  })

  if (response.status === 429) throw new Error('BUSY')
  if (!response.ok) {
    // Log status and Google's reason (key is never part of this message)
    const detail = await response.json().catch(() => ({}))
    console.error(
      'Gemini request failed with status',
      response.status,
      '-',
      detail?.error?.message || 'no details'
    )
    throw new Error('FAILED')
  }

  const data = await response.json()
  const parts = data?.candidates?.[0]?.content?.parts
  const text = Array.isArray(parts) ? parts.map((p) => p.text || '').join('').trim() : ''
  if (!text) {
    console.error(
      'Gemini replied with no text:',
      JSON.stringify(data?.promptFeedback || data?.candidates?.[0]?.finishReason || 'unknown')
    )
    throw new Error('EMPTY')
  }
  return text
}