"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@payloadcms/ui";

export function SyncGitHub() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const sync = async () => {
    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/api/cms-sync/github", { method: "POST" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "GitHub sync failed.");
      setMessage(data.imported ? `Imported ${data.imported} draft projects.` : "All public repositories are already synced.");
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "GitHub sync failed.");
    } finally {
      setPending(false);
    }
  };

  return <div className="dataden-cms-sync">
    <Button buttonStyle="secondary" onClick={sync} disabled={pending}>{pending ? "Syncing…" : "Sync GitHub"}</Button>
    {message && <span role="status">{message}</span>}
  </div>;
}
