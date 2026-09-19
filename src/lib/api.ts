export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  city: string;
  investment: string;
  experience: string;
  message: string;
};

export async function sendContact(payload: ContactPayload) {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = (await res.json().catch(() => ({}))) as { error?: string };

  if (!res.ok) {
    throw new Error(data.error || "Não foi possível enviar a mensagem.");
  }

  return data;
}
