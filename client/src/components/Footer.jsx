import { FiShield, FiGithub, FiTwitter, FiLinkedin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12 px-6 bg-surface/40">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <FiShield className="text-neon text-2xl" />
            <span className="text-xl font-bold">
              Netra<span className="gradient-text">Secure</span>
            </span>
          </div>
          <p className="text-gray-500 text-sm">AI-powered cybersecurity platform built for a safer digital future.</p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Platform</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><a href="#features" className="hover:text-neon transition">Features</a></li>
            <li><a href="#scanner" className="hover:text-neon transition">URL Scanner</a></li>
            <li><a href="#chatbot" className="hover:text-neon transition">AI Chatbot</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><a href="#how" className="hover:text-neon transition">How It Works</a></li>
            <li><a href="#contact" className="hover:text-neon transition">Contact</a></li>
            <li><a href="#" className="hover:text-neon transition">Privacy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Connect</h4>
          <div className="flex gap-4 text-xl text-gray-400">
            <a href="#" className="hover:text-neon transition"><FiGithub /></a>
            <a href="#" className="hover:text-neon transition"><FiTwitter /></a>
            <a href="#" className="hover:text-neon transition"><FiLinkedin /></a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/5 text-center text-gray-600 text-sm">
        © {new Date().getFullYear()} NetraSecure AI. All rights reserved.
      </div>
    </footer>
  );
}
