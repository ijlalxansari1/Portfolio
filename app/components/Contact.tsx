"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Mail, Globe, Loader2, Copy, Check } from "lucide-react";
import { trackEvent } from "./AnalyticsTracker";

import { useLanguage } from "../context/LanguageContext";
import { translations } from "../context/translations";

import { storage } from "../utils/storage";

import { FiverrIcon, SpotifyIcon, SoundCloudIcon } from "./icons/SocialIcons";

export default function Contact() {
  const { language } = useLanguage();
  const t = translations[language].contact;
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [isPruning, setIsPruning] = useState(false);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const [dynamicOptions, setDynamicOptions] = useState<string[]>([]);

  // Load admin services to populate the subject dropdown
  useEffect(() => {
    const loadServices = () => {
      const data = localStorage.getItem("admin-services-jr");
      const opts = new Set<string>();
      if (data) {
        try {
          const parsed = JSON.parse(data);
          parsed.forEach((s: any) => {
            if (s.title || s.name) opts.add(s.title || s.name);
          });
        } catch {}
      }
      setDynamicOptions(Array.from(opts));
    };
    loadServices();
  }, []);

  const handleCopy = (value: string, label: string) => {
    navigator.clipboard.writeText(value);
    setCopiedItem(label);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const handleClearPrune = () => {
    setIsPruning(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" });
      setIsPruning(false);
    }, 1000); // 1 second animation time
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple Validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage(language === 'en' ? "Please fill in all required fields." : "Bitte füllen Sie alle Pflichtfelder aus.");
      return;
    }

    setStatus("sending");

    try {
      // 1. Sync to Postgres Backend First
      try {
        const response = await fetch("/api/data/emails", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            serviceType: formData.subject,
            message: formData.message,
          })
        });
        if (!response.ok) throw new Error("Database sync failed");
      } catch (err) {
        console.error("Failed to sync to database", err);
        throw new Error("Database sync failed");
      }

      // 2. Try EmailJS (Non-blocking if it fails)
      try {
        if (formRef.current) {
          const { default: emailjs } = await import("@emailjs/browser");
          await emailjs.sendForm(
            'YOUR_SERVICE_ID', 
            'YOUR_TEMPLATE_ID', 
            formRef.current, 
            'YOUR_PUBLIC_KEY'
          );
        }
      } catch (err) {
        console.warn("EmailJS Not Configured or Failed:", err);
        // We do NOT throw here so the form still succeeds for the database
      }

      trackEvent("form_submit", { name: formData.name });

      setStatus("success");
    } catch (err) {
      console.error("Form Submission Error:", err);
      setStatus("error");
      setErrorMessage(language === 'en' ? "Failed to send message. Please try again." : "Nachricht konnte nicht gesendet werden.");
    }
  };

  return (
    <div className="w-full">
      <div className="max-w-4xl mx-auto">
        <p className="section-label uppercase tracking-[3px] text-[9px] font-bold mb-0.5 text-center text-[var(--accent)]">{t.label}</p>
        <h2 className="section-heading text-[20px] md:text-[24px] font-black text-[var(--text-primary)] mb-0.5 text-center">{t.title}</h2>
        <p className="text-[11px] text-[var(--text-secondary)] text-center mb-2.5 max-w-xl mx-auto leading-relaxed opacity-60">
          {t.subheading}
        </p>

        {/* Form */}
        <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl p-3.5 sm:p-4 shadow-lg relative overflow-hidden">
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes prune {
              0% { opacity: 1; filter: contrast(1) sepia(0); box-shadow: none; transform: translateY(0) scale(1); }
              30% { opacity: 1; filter: contrast(2) sepia(1) hue-rotate(340deg); box-shadow: 0 0 30px 10px rgba(255,140,0,0.8); transform: translateY(-3px) scale(1.02); border-color: #ff8c00; color: transparent; background: rgba(255,140,0,0.2); }
              100% { opacity: 0; filter: blur(15px) sepia(1) hue-rotate(340deg); box-shadow: 0 0 60px 20px rgba(255,80,0,0); transform: translateY(-20px) scale(1.1); border-color: transparent; }
            }
            .prune-anim input, .prune-anim select, .prune-anim textarea {
              animation: prune 1s ease-out forwards;
            }
          `}} />
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="flex flex-col items-center justify-center text-center p-4 sm:p-6 bg-[var(--bg-secondary)] border border-[var(--accent)]/30 rounded-xl shadow-sm relative overflow-hidden"
              >
                {/* Subtle background glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--accent)]/10 to-transparent pointer-events-none" />
                
                <div className="w-10 h-10 bg-[var(--accent)]/10 rounded-full flex items-center justify-center mb-2 border border-[var(--accent)]/30 shadow-sm relative z-10">
                  <CheckCircle2 size={20} className="text-[var(--accent)]" />
                </div>
                <h3 className="text-base font-black text-[var(--text-primary)] mb-1 tracking-tight relative z-10">
                  {language === 'en' ? "Message Sent Successfully!" : "Nachricht erfolgreich gesendet!"}
                </h3>
                <p className="text-[11px] text-[var(--text-secondary)] mb-3 max-w-md leading-relaxed relative z-10">
                  {language === 'en' 
                    ? `Thank you for reaching out, ${formData.name || "friend"}. I've received your message and will get back to you as soon as possible.` 
                    : `Vielen Dank für Ihre Nachricht, ${formData.name || "Freund"}. Ich habe Ihr Anliegen erhalten und werde mich so schnell wie möglich bei Ihnen melden.`}
                </p>
                <button 
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setFormData({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="px-4 py-2 bg-[var(--accent)] text-[var(--text-on-accent)] hover:bg-[var(--accent)]/90 font-black uppercase tracking-[0.2em] rounded-lg transition-all shadow-md text-[9px] hover:scale-105 relative z-10"
                >
                  {language === 'en' ? "Send Another Message" : "Neue Nachricht senden"}
                </button>
              </motion.div>
            ) : (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                ref={formRef} 
                onSubmit={handleSubmit} 
                className={`space-y-2.5 ${isPruning ? 'prune-anim pointer-events-none' : ''}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  <div className="space-y-0.5">
                    <label htmlFor="user_name" className="text-[8px] font-black uppercase tracking-widest text-[var(--text-secondary)] ml-1">{t.name}</label>
                    <input 
                       id="user_name"
                       type="text" 
                       name="user_name"
                       placeholder="John Doe" 
                       value={formData.name}
                       onChange={e => setFormData({ ...formData, name: e.target.value })}
                       className="w-full bg-[var(--bg-card)] border border-[var(--border)] rounded-lg px-3 py-1.5 text-[var(--text-primary)] text-xs outline-none focus:border-[var(--accent)] transition-all placeholder:text-[var(--text-secondary)]/20"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <label htmlFor="user_email" className="text-[8px] font-black uppercase tracking-widest text-[var(--text-secondary)] ml-1">{t.email}</label>
                    <input 
                       id="user_email"
                       type="email" 
                       name="user_email"
                       placeholder="john@example.com" 
                       value={formData.email}
                       onChange={e => setFormData({ ...formData, email: e.target.value })}
                       className="w-full bg-[var(--bg-card)] border border-[var(--border)] rounded-lg px-3 py-1.5 text-[var(--text-primary)] text-xs outline-none focus:border-[var(--accent)] transition-all placeholder:text-[var(--text-secondary)]/20"
                    />
                  </div>
                </div>
                
                <div className="space-y-0.5">
                  <label htmlFor="subject" className="text-[8px] font-black uppercase tracking-widest text-[var(--text-secondary)] ml-1">{t.subject}</label>
                  <div className="relative group">
                    <select 
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={e => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-[var(--bg-card)] border border-[var(--border)] rounded-lg px-3 py-1.5 text-[var(--text-primary)] text-xs outline-none focus:border-[var(--accent)] transition-all appearance-none cursor-pointer"
                    >
                      <option value="" disabled>{t.subject_placeholder}</option>
                      <option value="Data Infrastructure">{language === 'en' ? "Data Infrastructure" : "Dateninfrastruktur"}</option>
                      <option value="AI/ML Research">{language === 'en' ? "AI/ML Research" : "KI/ML-Forschung"}</option>
                      <option value="Technical Consultation">{language === 'en' ? "Technical Consultation" : "Technische Beratung"}</option>
                      <option value="Freelance Project">{language === 'en' ? "Freelance Project" : "Freiberufliches Projekt"}</option>
                      {dynamicOptions.map(opt => (
                        <option key={opt} value={opt}>✨ {opt}</option>
                      ))}
                      <option value="Other">{language === 'en' ? "Other" : "Sonstiges"}</option>
                    </select>
                    
                    {/* Custom dropdown arrow */}
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors">
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </div>
                  </div>
                </div>

                <div className="space-y-0.5">
                  <label htmlFor="message" className="text-[8px] font-black uppercase tracking-widest text-[var(--text-secondary)] ml-1">{t.message}</label>
                  <textarea 
                    id="message"
                    name="message"
                    rows={2} 
                    placeholder={t.message_placeholder} 
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[var(--bg-card)] border border-[var(--border)] rounded-lg px-3 py-1.5 text-[var(--text-primary)] text-xs outline-none focus:border-[var(--accent)] transition-all placeholder:text-[var(--text-secondary)]/20 resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-1">
                  <button 
                    type="button" 
                    onClick={handleClearPrune}
                    className="px-4 py-2 bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[#ff8c00] hover:border-[#ff8c00]/50 font-black uppercase tracking-widest rounded-lg flex items-center justify-center transition-all text-[9px]"
                  >
                    Clear
                  </button>
                  <button 
                    type="submit" 
                    disabled={status === "sending" || isPruning}
                    className="flex-1 py-2 bg-[var(--accent)] text-[var(--bg-primary)] font-black uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed text-[9px]"
                  >
                    {status === "sending" ? <><Loader2 size={14} className="animate-spin" /> {language === 'en' ? "Sending..." : "Senden..."}</> : 
                     <><Send size={14} /> {t.submit_idle}</>}
                  </button>
                </div>
                {status === "error" && <p role="alert" className="text-red-400 text-[11px] font-bold text-center mt-1">{errorMessage}</p>}
              </motion.form>
            )}
          </AnimatePresence>
          
          {/* Background Decorative */}
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#00e87a]/5 rounded-full blur-[100px] pointer-events-none" />
        </div>

        {/* Contact Channels */}
        <div className="mt-2.5 space-y-2 w-full">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { label: t.email_label, value: "ansariijlal90@gmail.com", icon: <Mail size={12} />, href: `mailto:${t.email_value}`, color: "from-blue-400/20 to-cyan-400/20", copyValue: t.email_value },
              { label: "LinkedIn", value: "ijlal-ansari", icon: <Globe size={12} />, href: "https://linkedin.com/in/ijlal-ansari-56b0371b0", color: "from-[#0077B5]/20 to-blue-400/20", copyValue: "https://linkedin.com/in/ijlal-ansari-56b0371b0" },
              { label: "GitHub", value: "ijlalxansari1", icon: <Globe size={12} />, href: "https://github.com/ijlalxansari1", color: "from-white/10 to-gray-400/20", copyValue: "https://github.com/ijlalxansari1" },
              { label: "Fiverr", value: "ijlalansari", icon: <FiverrIcon size={12} />, href: "https://www.fiverr.com/s/8xdmv6g", color: "from-[#1DBF73]/20 to-emerald-400/20", copyValue: "https://www.fiverr.com/s/8xdmv6g" },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -1 }}
                className="relative group flex items-center justify-between gap-1.5 px-2.5 py-1.5 bg-white/[0.03] border border-white/5 rounded-lg hover:border-white/10 hover:bg-white/[0.05] transition-all"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className={`w-6 h-6 rounded-md bg-gradient-to-br ${item.color} flex items-center justify-center text-white shrink-0`}>
                    {item.icon}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="contact-channel-label text-[7px] font-black uppercase tracking-wider text-[var(--text-secondary)] opacity-50">{item.label}</span>
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold text-[var(--text-primary)] hover:text-[var(--accent)] transition-all truncate">
                      {item.value}
                    </a>
                  </div>
                </div>
                
                <button 
                  onClick={(e) => { e.preventDefault(); handleCopy(item.copyValue, item.label); }}
                  className="w-5 h-5 rounded bg-black/40 border border-white/10 flex items-center justify-center text-[var(--text-secondary)] hover:text-white hover:bg-white/10 transition-colors shrink-0"
                  aria-label={`Copy ${item.label}`}
                >
                  {copiedItem === item.label ? <Check size={10} className="text-[#00e87a]" /> : <Copy size={10} />}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Global Toast for Copied Status */}
        <div aria-live="polite" aria-atomic="true">
          <AnimatePresence>
            {copiedItem && (
              <motion.div
                initial={{ opacity: 0, y: 50, x: "-50%" }}
                animate={{ opacity: 1, y: 0, x: "-50%" }}
                exit={{ opacity: 0, y: 50, x: "-50%" }}
                className="fixed bottom-10 left-1/2 z-[10000] px-6 py-3 bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-2xl rounded-2xl flex items-center gap-3"
              >
                <CheckCircle2 size={16} className="text-[var(--accent)]" />
                <span className="text-[12px] font-black uppercase tracking-widest text-[var(--text-primary)]">
                  {copiedItem} Copied
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

