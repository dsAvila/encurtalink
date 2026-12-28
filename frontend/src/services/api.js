const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

export async function shortenUrl(url) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}/api/links`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url }),
    });
  } catch {
    throw new Error(
      "Não foi possível conectar ao servidor. Verifique se a API está ligada.",
    );
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.error || "Não foi possível encurtar o link. Tente novamente.",
    );
  }

  return data;
}
