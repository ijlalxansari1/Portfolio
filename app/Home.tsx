"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import AnalyticsTracker, { trackEvent } from "./components/AnalyticsTracker";
import MaintenanceScreen from "./components/MaintenanceScreen";
import RecruiterPortfolio from "./components/RecruiterPortfolio";
import { storage } from "./utils/storage";
import type { HomepageContent } from "./utils/homepage-content";

const ImmersiveHome = dynamic(() => import("./ImmersiveHome"), { ssr: false });
const DataLoader = dynamic(() => import("./components/DataLoader"), { ssr: false });
const Terminal = dynamic(() => import("./components/Terminal"), { ssr: false });

export default function Home({ content }: { content: HomepageContent }) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [maintenance, setMaintenance] = useState(content.maintenanceMode);
  const [showTerminal, setShowTerminal] = useState(false);
  const immersive = mounted && (theme === "doom" || theme === "loki");

  useEffect(() => {
    setMounted(true);
    const updateConfig = (event: Event) => {
      const change = (event as CustomEvent<{ keys?: string[]; data?: Record<string, { maintenanceMode?: boolean }> }>).detail;
      if (change?.keys && !change.keys.includes("admin-config")) return;
      const config = change?.data?.["admin-config"] ?? storage.get<{ maintenanceMode?: boolean } | null>("admin-config", null);
      if (config) setMaintenance(Boolean(config.maintenanceMode));
    };
    window.addEventListener("admin-updated", updateConfig);
    return () => window.removeEventListener("admin-updated", updateConfig);
  }, []);

  useEffect(() => {
    if (immersive) return;
    let buffer = "";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "a") {
        event.preventDefault();
        window.location.assign("/admin");
        return;
      }
      if (showTerminal || event.ctrlKey || event.metaKey || event.altKey ||
          (event.target instanceof HTMLElement && event.target.closest("input, textarea, select, [contenteditable]"))) {
        buffer = "";
        return;
      }
      if (event.key.length !== 1) return;
      buffer = (buffer + event.key.toLowerCase()).slice(-5);
      if (buffer === "ijlal") {
        buffer = "";
        setShowTerminal(true);
        trackEvent("terminal_open");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [immersive, showTerminal]);

  if (immersive) return <ImmersiveHome content={{ ...content, maintenanceMode: maintenance }} />;

  return (
    <>
      {maintenance ? <MaintenanceScreen /> : (
        <>
          <RecruiterPortfolio content={content} onOpenTerminal={() => {
            setShowTerminal(true);
            trackEvent("terminal_open");
          }} />
          <AnalyticsTracker />
        </>
      )}
      <DataLoader />
      {showTerminal && <Terminal isOpen onClose={() => setShowTerminal(false)} />}
    </>
  );
}
