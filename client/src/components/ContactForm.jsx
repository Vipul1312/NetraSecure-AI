import { useState } from "react";
import { FiSend, FiMail, FiPhone, FiClock } from "react-icons/fi";
import API from "../config/api";

export default function ContactForm() {
  const [form, setForm] = useState({ fullName: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.subject || !form.message) { setStatus({ type: "error", text: "Please fill in all fields." }); return; }
    setLoading(true); setStatus({ type: "", text: "" });
    try {
      const res = await API.post("/contact", form);
      setStatus({ type: "success", text: res.data.message });
      setForm({ fullName: "", email: "", subject: "", message: "" });
    } catch { setStatus({ type: "error", text: "Something went wrong." }); }
    finally { setLoading(false); }
  };

  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold rounded-full border border-neon/30 text-neon bg-neon/5 uppercase tracking-widest">Support</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Get <span className="gradient-text">Support</span></h2>
            <p className="text-gray-400 mb-8">We're here to help you 24/7. Fill out the form and our team will get back to you.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full Name" className="w-full px-4 py-3.5 rounded-xl bg-card border border-white/10 focus:border-neon focus:outline-none text-gray-200 text-sm" />
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email Address" className="w-full px-4 py-3.5 rounded-xl bg-card border border-white/10 focus:border-neon focus:outline-none text-gray-200 text-sm" />
              <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Subject" className="w-full px-4 py-3.5 rounded-xl bg-card border border-white/10 focus:border-neon focus:outline-none text-gray-200 text-sm" />
              <textarea name="message" value={form.message} onChange={handleChange} rows="4" placeholder="Your Message" className="w-full px-4 py-3.5 rounded-xl bg-card border border-white/10 focus:border-neon focus:outline-none text-gray-200 text-sm resize-none" />
              <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-neon to-neonDark text-base font-bold text-sm hover:opacity-90 transition disabled:opacity-50 shadow-neon">
                <FiSend size={15} /> {loading ? "Sending..." : "Send Message"}
              </button>
              {status.text && <p className={`text-sm text-center ${status.type === "success" ? "text-green-400" : "text-red-400"}`}>{status.text}</p>}
            </form>
          </div>
          <div className="flex flex-col justify-center space-y-6">
            {[
              { icon: <FiMail size={20} />, label: "Email", value: "support@netrasecure.ai" },
              { icon: <FiPhone size={20} />, label: "Phone", value: "+91 12345 67890" },
              { icon: <FiClock size={20} />, label: "Response Time", value: "Within 24 Hours" },
            ].map((c, i) => (
              <div key={i} className="flex items-center gap-5 p-6 rounded-2xl bg-card border border-white/5 hover:border-neon/20 transition">
                <div className="w-12 h-12 rounded-xl bg-neon/10 flex items-center justify-center text-neon shrink-0">{c.icon}</div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">{c.label}</div>
                  <div className="font-semibold text-white">{c.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}