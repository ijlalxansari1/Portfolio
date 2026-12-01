import "../globals.css";
import "../theme-experiences.css";
import "../recruiter-portfolio.css";
import { ToastProvider } from "./Toast";
import { ThemeProvider } from "./ThemeProvider";
import { LanguageProvider } from "../context/LanguageContext";

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="portfolio" storageKey="portfolio-theme-v4" enableSystem={false}
      themes={["portfolio", "dark", "midnight", "slate", "doom", "loki"]}>
      <style>{":root { --font-poppins: var(--font-jakarta); }"}</style>
      <LanguageProvider><ToastProvider>{children}</ToastProvider></LanguageProvider>
    </ThemeProvider>
  );
}
