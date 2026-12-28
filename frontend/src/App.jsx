import { useState } from "react";
import { shortenUrl } from "./services/api";

function App() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setResult(null);
    setCopied(false);

    const trimmedUrl = url.trim();
    if (!trimmedUrl) {
      setError("Cole uma URL antes de encurtar.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const data = await shortenUrl(trimmedUrl);
      setResult(data);
      setUrl("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Ocorreu um erro inesperado.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function handleCopy() {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(result.short_url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError(
        "Não foi possível copiar automaticamente. Selecione o link manualmente.",
      );
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-4">
      <section className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <header className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            EncurtaLink
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Cole uma URL longa para gerar um link curto e pronto para
            compartilhar.
          </p>
        </header>

        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          <label htmlFor="url-input" className="sr-only">
            URL para encurtar
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="url-input"
              type="url"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="https://exemplo.com/uma-url-bem-longa"
              disabled={isLoading}
              className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-100"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="shrink-0 cursor-pointer rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? "Encurtando..." : "Encurtar"}
            </button>
          </div>
        </form>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {result && (
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Seu link curto
            </p>
            <div className="mt-2 flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <a
                  href={result.short_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate text-base font-semibold text-indigo-600 hover:underline"
                >
                  {result.short_url}
                </a>
                <p
                  title={result.original_url}
                  className="mt-0.5 truncate text-xs text-slate-500"
                >
                  {result.original_url}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className={`shrink-0 cursor-pointer rounded-lg px-3.5 py-2 text-xs font-medium transition &{copied ? "bg-emerald-600 text-white" : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"}`}
              >
                {copied ? "Copiado!" : "Copiar"}
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
