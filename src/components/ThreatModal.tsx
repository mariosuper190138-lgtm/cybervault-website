import { Threat } from "../types";
import { 
  ShieldCheck, AlertTriangle, ShieldX, Ban, Network, 
  Users, UserMinus, ShieldAlert, X 
} from "lucide-react";

interface ThreatModalProps {
  threat: Threat | null;
  onClose: () => void;
}

export function ThreatModal({ threat, onClose }: ThreatModalProps) {
  if (!threat) return null;

  // Render correct icon based on iconName
  const renderIcon = (name: string, className: string) => {
    switch (name) {
      case "alert-triangle":
        return <AlertTriangle className={className} />;
      case "shield-off":
        return <ShieldX className={className} />;
      case "lock":
        return <Ban className={className} />;
      case "network":
        return <Network className={className} />;
      case "users":
        return <Users className={className} />;
      case "user-x":
        return <UserMinus className={className} />;
      default:
        return <ShieldAlert className={className} />;
    }
  };

  const getSeverityBadge = (sev: "low" | "medium" | "high" | "critical") => {
    switch (sev) {
      case "critical":
        return (
          <span className="bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider animate-pulse flex items-center gap-1.5 shadow-[0_0_10px_rgba(239,68,68,0.2)]">
            <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-ping"></span>
            ความรุนแรงสูงสุด (Critical)
          </span>
        );
      case "high":
        return (
          <span className="bg-orange-500/20 text-orange-400 border border-orange-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_8px_rgba(249,115,22,0.15)]">
            <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse"></span>
            ความรุนแรงสูง (High)
          </span>
        );
      case "medium":
        return (
          <span className="bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></span>
            ความรุนแรงปานกลาง (Medium)
          </span>
        );
      default:
        return (
          <span className="bg-blue-500/20 text-blue-400 border border-blue-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
            ความรุนแรงต่ำ (Low)
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-dark-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in overflow-y-auto">
      <div className="bg-dark-900 border border-cyber-cyan/30 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl shadow-cyber-cyan/10 my-8">
        
        {/* Header Block */}
        <div className="bg-dark-950/80 px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-cyber-cyan/10 flex items-center justify-center shadow-inner">
              {renderIcon(threat.iconName, "w-6 h-6 text-cyber-cyan")}
            </div>
            <div>
              <h4 className="text-xl font-bold text-white font-prompt">{threat.title}</h4>
              <p className="text-xs text-cyber-cyan">เรียนรู้วิธีการทำงานและกลโกงป้องกันภัย</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-white/5 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto scrollbar-hide">
          {/* Severity & Summary description */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            {getSeverityBadge(threat.severity)}
            <span className="text-xs text-gray-400">CyberVault Core Intel Database</span>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider font-prompt">คำอธิบายย่อ:</span>
            <p className="text-sm text-gray-200 leading-relaxed font-prompt">{threat.description}</p>
          </div>

          {/* How It Works */}
          <div className="bg-dark-950/60 p-4 rounded-xl border border-white/5 space-y-2">
            <h5 className="text-xs font-bold text-cyber-cyan uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1 h-3 bg-cyber-cyan rounded-full inline-block"></span>
              กลไกการโจมตี (Attack Vector):
            </h5>
            <p className="text-xs text-gray-300 leading-relaxed font-prompt">{threat.howItWorks}</p>
          </div>

          {/* Primary Target & Real Example */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="border border-white/5 p-4 rounded-xl bg-white/[0.01]">
              <h5 className="text-xs font-bold text-cyber-lightblue uppercase tracking-wider mb-1">เป้าหมายสูงสุด:</h5>
              <p className="text-xs text-gray-300 leading-relaxed font-prompt">{threat.target}</p>
            </div>
            <div className="border border-white/5 p-4 rounded-xl bg-white/[0.01]">
              <h5 className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-1">ตัวอย่างเหตุการณ์จริง:</h5>
              <p className="text-xs text-gray-300 leading-relaxed font-prompt">{threat.example}</p>
            </div>
          </div>

          {/* Specific Prevention Checklist */}
          <div className="space-y-3">
            <h5 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              มาตรการป้องกันเฉพาะทาง (Security Guide):
            </h5>
            <div className="space-y-2">
              {threat.prevention.map((step, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-200 leading-relaxed bg-emerald-500/5 p-3 rounded-lg border border-emerald-500/10 font-prompt">
                  <span className="font-mono text-emerald-400 font-bold shrink-0">0{idx + 1}.</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-dark-950/80 px-6 py-4 border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-cyber-cyan to-cyber-blue text-white font-semibold text-xs transition-transform hover:scale-105 cursor-pointer font-prompt btn-glow"
          >
            เข้าใจและรับทราบแนวทางป้องกัน
          </button>
        </div>

      </div>
    </div>
  );
}
