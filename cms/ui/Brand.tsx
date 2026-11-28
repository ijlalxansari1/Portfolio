import { Database } from "lucide-react";

export function DataDenIcon() {
  return <span className="dataden-cms-mark" aria-hidden="true"><Database size={16} /></span>;
}

export function DataDenLogo() {
  return <span className="dataden-cms-logo"><DataDenIcon />DataDen CMS</span>;
}

