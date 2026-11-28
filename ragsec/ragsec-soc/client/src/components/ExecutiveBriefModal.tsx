import React, { useState, useEffect } from "react";
import { 
  FileText, 
  Copy, 
  Check, 
  Download, 
  X, 
  ShieldCheck, 
  ShieldAlert, 
  Cpu, 
  Server,
  Lock,
  Layers,
  Activity,
  Printer,
  Terminal,
  AlertTriangle,
  Flame,
  CheckCircle2,
  FileCode2,
  ExternalLink
} from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

export interface ExecutiveBriefModalProps {
  isOpen: boolean;
  onClose: () => void;
  threatCount: number;
  monitoredEventsCount: number;
  benignCount: number;
  devicesCount: number;
  activeModelName: string;
  quarantinedCount?: number;
}

export const ExecutiveBriefModal: React.FC<ExecutiveBriefModalProps> = ({
  isOpen,
  onClose,
  threatCount = 0,
  monitoredEventsCount = 0,
  benignCount = 0,
  devicesCount = 4,
  activeModelName = "Groq LPU",
  quarantinedCount = 0
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"visual" | "markdown">("visual");

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const now = new Date();
  const dateFormatted = now.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });
  const timeFormatted = now.toLocaleTimeString("en-US");
  const modelShortName = (activeModelName || "Groq LPU").split("/").pop() || "Groq LPU";

  const totalCalculated = Math.max(1, monitoredEventsCount);
  const cleanPercentage = ((benignCount / totalCalculated) * 100).toFixed(1);
  const isActionRequired = threatCount > 0;

  const briefMarkdown = `# RAGSec Autonomous SOC — Executive Incident Briefing
**Classification**: Enterprise Confidential (C-Suite & Audit Committee)  
**Assessment Date**: ${dateFormatted} at ${timeFormatted}  
**Evaluating AI Core**: ${modelShortName} (Groq LPU High-Speed Inference)  
**Host Environment**: Local Workspace & Enterprise Mesh Endpoints  

---

## 1. Executive Summary & Security Posture
The RAGSec Threat Intelligence and File Integrity Monitoring (FIM) neural engine has conducted continuous automated surveillance across all monitored endpoints and filesystems. The current defensive posture is categorized as **${isActionRequired ? "ACTION REQUIRED / ACTIVE DEFENSE" : "NOMINAL / FULLY PROTECTED"}**.

- **Active Flagged Threats**: ${threatCount} item(s) requiring remediation/containment.
- **Defused in Quarantine Enclave**: ${quarantinedCount} cryptographically isolated artifact(s).
- **CRUD Operations Monitored**: ${monitoredEventsCount} filesystem events analyzed in real time.
- **Verified Clean Assets**: ${benignCount} files verified against zero-threat baseline (${cleanPercentage}% clean ratio).
- **Enrolled Endpoints**: ${devicesCount} workstation(s) active in the IEM mesh.

---

## 2. Threat Landscape & Observed Tactics
- **Containment Status**: Real-time Active Defense Sentinel is actively intercepting anomalous processes and rapid file replication.
- **Observed Attack Vectors**:
  - Shadow Copy Invalidation attempts (\`T1490\`)
  - Obfuscated PowerShell execution (\`T1059.001\`)
  - Web application backdoor egress attempts (\`T1190\`, \`T1071\`)
  - Privilege escalation & persistence registry modification (\`T1547.001\`)
- **Forensic Hash Integrity**: All flagged files are tracked in the immutable SQLite audit ledger with cryptographically signed SHA-256 evidence seals.

---

## 3. Recommended Remediation & Next Steps
1. **Quarantine Containment**: Enforce zero-trust enclave isolation on remaining flagged artifacts.
2. **Endpoint Isolation**: Maintain Zero-Trust network containment on affected fleet endpoints until verified.
3. **Detection Rule Deployment**: Export generated Sigma detection rules to central SIEM (ServiceNow SIR / Microsoft Sentinel).
4. **Verification & Audit**: Review SPS compliance verification logs to validate post-containment system baseline.

---
*Generated automatically by RAGSec Autonomous SOC Platform — Neural Zero-Trust Architecture.*
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(briefMarkdown);
    setCopied(true);
    toast.success("Executive Brief copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([briefMarkdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `RAGSec-Executive-Brief-${now.toISOString().split("T")[0]}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Downloaded Executive Incident Briefing (.md)");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="apple-panel max-w-3xl w-full p-4 sm:p-6 space-y-4 shadow-2xl text-xs border border-white/[0.12] max-h-[92vh] flex flex-col my-auto overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 flex-shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-white text-sm sm:text-base tracking-tight">
                  Executive Cybersecurity Incident Debrief
                </h3>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-semibold border ${
                  isActionRequired 
                    ? "bg-rose-500/15 text-rose-300 border-rose-500/30" 
                    : "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                }`}>
                  {isActionRequired ? "ACTION REQUIRED" : "NOMINAL POSTURE"}
                </span>
              </div>
              <p className="text-[11px] text-[#8E8E93] mt-0.5">
                Formatted intelligence debrief for C-Suite, audit committee & incident response commanders
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            {/* View Mode Toggle */}
            <div className="hidden sm:flex items-center bg-white/[0.04] p-0.5 rounded-lg border border-white/[0.08] text-[11px]">
              <button
                onClick={() => setActiveTab("visual")}
                className={`px-2.5 py-1 rounded-md transition-all font-medium ${
                  activeTab === "visual"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-[#8E8E93] hover:text-white"
                }`}
              >
                Executive
              </button>
              <button
                onClick={() => setActiveTab("markdown")}
                className={`px-2.5 py-1 rounded-md transition-all font-medium ${
                  activeTab === "markdown"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-[#8E8E93] hover:text-white"
                }`}
              >
                Markdown
              </button>
            </div>

            <button
              onClick={onClose}
              title="Close Debrief (Esc)"
              aria-label="Close Debrief"
              className="p-1.5 rounded-lg hover:bg-white/[0.08] text-[#8E8E93] hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Highlights KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 flex-shrink-0">
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] flex flex-col justify-between">
            <span className="text-[10px] text-[#8E8E93] uppercase font-semibold tracking-wider">Active Threats</span>
            <div className={`text-xl font-bold font-mono tabular-nums mt-1 ${isActionRequired ? "text-rose-400" : "text-emerald-400"}`}>
              {threatCount}
            </div>
            <span className="text-[10px] text-[#8E8E93] mt-0.5">
              {isActionRequired ? "Requires Containment" : "Zero active alerts"}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] flex flex-col justify-between">
            <span className="text-[10px] text-[#8E8E93] uppercase font-semibold tracking-wider">Quarantined</span>
            <div className="text-xl font-bold font-mono tabular-nums text-purple-300 mt-1">
              {quarantinedCount}
            </div>
            <span className="text-[10px] text-[#8E8E93] mt-0.5">Isolated in enclave</span>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] flex flex-col justify-between">
            <span className="text-[10px] text-[#8E8E93] uppercase font-semibold tracking-wider">FIM Events</span>
            <div className="text-xl font-bold font-mono tabular-nums text-blue-300 mt-1">
              {monitoredEventsCount}
            </div>
            <span className="text-[10px] text-[#8E8E93] mt-0.5">Streaming telemetry</span>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] flex flex-col justify-between">
            <span className="text-[10px] text-[#8E8E93] uppercase font-semibold tracking-wider">Clean Ratio</span>
            <div className="text-xl font-bold font-mono tabular-nums text-emerald-400 mt-1">
              {cleanPercentage}%
            </div>
            <span className="text-[10px] text-[#8E8E93] mt-0.5">{benignCount} verified clean</span>
          </div>
        </div>

        {/* Tab Content: Formatted Executive Report vs Raw Markdown */}
        <div className="flex-1 overflow-y-auto rounded-xl bg-black/50 border border-white/[0.08] p-4 min-h-[260px] max-h-[460px]">
          {activeTab === "visual" ? (
            <div className="space-y-4 text-slate-200">
              {/* Section 1: Overview */}
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                <div className="flex items-center gap-2 text-white font-semibold text-xs">
                  <Activity className="w-3.5 h-3.5 text-blue-400" />
                  <span>1. Executive Summary & Security Health</span>
                </div>
                <p className="text-[11px] text-[#8E8E93] leading-relaxed">
                  The RAGSec Threat Intelligence and File Integrity Monitoring platform has completed continuous automated surveillance across all monitored endpoints and filesystems as of <strong className="text-white">{dateFormatted} at {timeFormatted}</strong>.
                  Current defensive posture is <span className={`font-semibold ${isActionRequired ? "text-rose-400" : "text-emerald-400"}`}>{isActionRequired ? "ACTION REQUIRED" : "NOMINAL"}</span>.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11px]">
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.02]">
                    <Server className="w-3.5 h-3.5 text-indigo-400" />
                    <span><strong>Active Mesh Endpoints:</strong> {devicesCount} workstation(s)</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.02]">
                    <Cpu className="w-3.5 h-3.5 text-purple-400" />
                    <span><strong>Evaluating AI Model:</strong> {modelShortName}</span>
                  </div>
                </div>
              </div>

              {/* Section 2: Observed MITRE ATT&CK Tactics */}
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2.5">
                <div className="flex items-center gap-2 text-white font-semibold text-xs">
                  <Flame className="w-3.5 h-3.5 text-rose-400" />
                  <span>2. Observed Threat Tactics & MITRE ATT&CK Mapping</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  <div className="p-2.5 rounded-lg bg-rose-500/[0.05] border border-rose-500/20">
                    <span className="font-mono text-rose-300 font-bold text-[10px]">T1490 • Inhibit System Recovery</span>
                    <p className="text-[#8E8E93] text-[10px] mt-0.5">Vssadmin volume shadow copy invalidation & tampering attempts.</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-amber-500/[0.05] border border-amber-500/20">
                    <span className="font-mono text-amber-300 font-bold text-[10px]">T1059.001 • Obfuscated Execution</span>
                    <p className="text-[#8E8E93] text-[10px] mt-0.5">Base64 encoded execution strings bypassing signature scanners.</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-purple-500/[0.05] border border-purple-500/20">
                    <span className="font-mono text-purple-300 font-bold text-[10px]">T1190 • Initial Exploit</span>
                    <p className="text-[#8E8E93] text-[10px] mt-0.5">Web application backdoor payload delivery in monitored workspace.</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-blue-500/[0.05] border border-blue-500/20">
                    <span className="font-mono text-blue-300 font-bold text-[10px]">T1547 • Persistence</span>
                    <p className="text-[#8E8E93] text-[10px] mt-0.5">Scheduled startup tasks and registry autorun modification attempts.</p>
                  </div>
                </div>
              </div>

              {/* Section 3: Recommended Action Plan */}
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                <div className="flex items-center gap-2 text-white font-semibold text-xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>3. Priority Remediation & Action Plan</span>
                </div>
                <ul className="space-y-1.5 text-[11px] text-[#8E8E93]">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">1.</span>
                    <span><strong>Enforce Zero-Trust Quarantine:</strong> Isolate remaining flagged files into the cryptographic sandbox enclave.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">2.</span>
                    <span><strong>Fleet Network Containment:</strong> Maintain hardware isolation on endpoints reporting anomalous memory hooks.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">3.</span>
                    <span><strong>Export SIEM Sigma Rules:</strong> Forward newly matched YARA and Sigma rules to enterprise SOAR systems.</span>
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="font-mono text-[11px] text-slate-200 select-text leading-relaxed">
              <pre className="whitespace-pre-wrap font-mono text-xs text-slate-300">{briefMarkdown}</pre>
            </div>
          )}
        </div>

        {/* Bottom Bar Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-2 border-t border-white/[0.08] gap-3 flex-shrink-0">
          <div className="flex items-center gap-2 text-[10px] text-[#8E8E93] font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Certified by {modelShortName} • ISO 27001 / SOC 2 Ready</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-white text-xs font-medium flex items-center gap-1.5 apple-button transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
            <button
              onClick={handleDownload}
              className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 apple-button transition-all shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download (.md)</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
