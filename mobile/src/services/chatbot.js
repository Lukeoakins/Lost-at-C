const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000';

export async function askChatbot(question) {
  const res = await fetch(`${API_URL}/chatbot/ask`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');

  return {
    text: data.answer,
    events: data.activities ?? [],
  };
}