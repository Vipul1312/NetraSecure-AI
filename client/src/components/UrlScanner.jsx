import { useState } from "react";
import { FiSearch, FiCheckCircle, FiAlertTriangle, FiXCircle } from "react-icons/fi";
import API from "../config/api";
import SectionTitle from "./SectionTitle";

export default function UrlScanner() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleScan = async () => {
    if (!url.trim()) {
      setError("Please enter a URL to scan");
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);
    try {
      const res = await API.post("/scan-url", { url });
      setResult(res.data);
    } catch {
      setError("Unable to scan the URL. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const styleMap = {
    safe: { color: "text-green-400", border: "border-green-400/40", icon: <FiCheckCircle /> },
    suspicious: { color: "text-yellow-400", border: "border-yellow-400/40", icon: <FiAlertTriangle /> },
    dangerous: { color: "text-red-400", border: "border-red-400/40", icon: <FiXCircle /> },
  };

  const current = result ? styleMap[result.status] || styleMap.safe : null;

  return (
    <section id="scanner" className="relative py-24 px-6 bg-surface/40">
      <div className="max-w-3xl mx-auto">
        <SectionTitle
          badge="URL Scanner"
          title={<>Scan Any <span className="gradient-text">URL</span></>}
          subtitle="Check if a website is safe before you visit it."
        />
        <div className="p-8 rounded-2xl bg-card border border-white/5 shadow-glow">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="flex-1 px-4 py-3 rounded-xl bg-base border border-white/10 focus:border-neon focus:outline-none text-gray-200"
            />
            <button
              onClick={handleScan}
              disabled={loading}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-neon to-accent text-base font-semibold hover:opacity-90 transition disabled:opacity-50"
            >
              <FiSearch /> {loading ? "Scanning..." : "Scan"}
            </button>
          </div>

          {error && <p className="mt-4 text-red-400 text-sm">{error}</p>}

          {result && current && (
            <div className={`mt-6 p-5 rounded-xl bg-base border ${current.border}`}>
              <div className={`flex items-center gap-2 text-lg font-semibold ${current.color}`}>
                <span className="text-2xl">{current.icon}</span>
                {result.status.toUpperCase()} · Risk: {result.risk.toUpperCase()}
              </div>
              <p className="mt-2 text-gray-400 text-sm">{result.message}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
