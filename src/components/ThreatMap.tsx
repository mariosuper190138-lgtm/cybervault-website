import { useState, useEffect, useRef } from "react";
import { Globe, Shield, Terminal, ShieldAlert, Cpu } from "lucide-react";

interface LogMessage {
  id: string;
  time: string;
  type: string;
  source: string;
  target: string;
  status: "BLOCKED" | "QUARANTINED" | "REROUTED" | "DETECTED";
}

const MOCK_IPS = [
  "103.45.21.118", "182.112.4.92", "45.72.19.204", "198.51.100.4", "203.0.113.88",
  "14.120.55.8", "88.201.12.199", "125.26.184.210", "171.96.220.34", "49.230.12.19"
];

const MOCK_TARGETS = [
  "DB-CLUSTER-TH-01", "API-GATEWAY-PUBLIC", "AUTH-SERVICE-MAIN", "GOV-PORTAL-MIRROR",
  "DATA-VAULT-PRIMARY", "CLOUD-NODE-ASIA", "ERP-CORE-SYSTEM", "DNS-NAMESERVER-TH"
];

const MOCK_TYPES = [
  "Brute Force Attempt", "SQL Injection", "XSS Payload", "Phishing Link Access",
  "Ransomware Vector", "DDoS Flood Stream", "Unauthorised SSH Login", "API Token Abuse"
];

const MOCK_STATUSES = [
  { text: "BLOCKED", color: "text-red-400 bg-red-400/10 border-red-500/20" },
  { text: "QUARANTINED", color: "text-amber-400 bg-amber-400/10 border-amber-500/20" },
  { text: "REROUTED", color: "text-sky-400 bg-sky-400/10 border-sky-500/20" },
  { text: "DETECTED", color: "text-purple-400 bg-purple-400/10 border-purple-500/20" }
] as const;

export function ThreatMap() {
  const [cumulativeAttacks, setCumulativeAttacks] = useState(1248);
  const [logs, setLogs] = useState<LogMessage[]>([]);
  const [activeAttackLine, setActiveAttackLine] = useState({ x1: 50, y1: 80, x2: 320, y2: 180 });
  const terminalRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logs
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  // Generate simulated logs
  useEffect(() => {
    // Initial logs
    const initialLogs: LogMessage[] = Array.from({ length: 6 }).map((_, i) => {
      const now = new Date();
      now.setSeconds(now.getSeconds() - (6 - i) * 5);
      const randomStatus = MOCK_STATUSES[Math.floor(Math.random() * MOCK_STATUSES.length)];
      return {
        id: Math.random().toString(),
        time: now.toTimeString().split(" ")[0],
        type: MOCK_TYPES[Math.floor(Math.random() * MOCK_TYPES.length)],
        source: MOCK_IPS[Math.floor(Math.random() * MOCK_IPS.length)],
        target: MOCK_TARGETS[Math.floor(Math.random() * MOCK_TARGETS.length)],
        status: randomStatus.text,
      };
    });
    setLogs(initialLogs);

    // Dynamic generation
    const interval = setInterval(() => {
      setCumulativeAttacks((prev) => prev + Math.floor(Math.random() * 3) + 1);

      const now = new Date();
      const randomStatus = MOCK_STATUSES[Math.floor(Math.random() * MOCK_STATUSES.length)];
      const newLog: LogMessage = {
        id: Math.random().toString(),
        time: now.toTimeString().split(" ")[0],
        type: MOCK_TYPES[Math.floor(Math.random() * MOCK_TYPES.length)],
        source: MOCK_IPS[Math.floor(Math.random() * MOCK_IPS.length)],
        target: MOCK_TARGETS[Math.floor(Math.random() * MOCK_TARGETS.length)],
        status: randomStatus.text,
      };

      setLogs((prev) => [...prev.slice(-15), newLog]);

      // Change SVG attack path coordinates to animate paths dynamically
      const x1 = 30 + Math.random() * 100;
      const y1 = 40 + Math.random() * 100;
      const x2 = 250 + Math.random() * 100;
      const y2 = 120 + Math.random() * 100;
      setActiveAttackLine({ x1, y1, x2, y2 });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="lg:col-span-5 bg-glass rounded-2xl p-6 card-glow border border-white/5 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-cyber-cyan animate-spin-slow" />
            <h3 className="text-lg font-bold text-white font-prompt">แผนที่ระบบตรวจจับภัยไซเบอร์</h3>
          </div>
          <span className="text-xs text-cyber-lightblue flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
            สด (Live Stream)
          </span>
        </div>

        {/* Dynamic Threat Map Visualization */}
        <div className="relative w-full aspect-[16/10] rounded-xl bg-dark-950/80 border border-cyber-cyan/10 overflow-hidden flex items-center justify-center group">
          {/* Map Grid Grid Overlay */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#00E5FF_1px,transparent_1px)] [background-size:20px_20px]"></div>

          {/* Abstract Country Outlines SVG */}
          <svg className="w-11/12 h-11/12 text-blue-950/40" viewBox="0 0 400 250" fill="currentColor">
            {/* Outline shapes to simulate continents/countries */}
            <path d="M40,50 Q100,30 140,70 T240,60 T320,100 T380,40 L390,120 L300,160 L180,180 L80,140 Z" />
            <path d="M50,150 Q120,130 180,190 T260,220 L290,240 L190,250 L80,210 Z" />
            <path d="M280,30 Q330,15 370,50 T390,120 L340,140 L290,90 Z" />
          </svg>

          {/* Animated Attack Path Layer */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 250" fill="none">
            {/* Static Target Hubs and Connections */}
            <line x1="50" y1="80" x2="180" y2="120" stroke="rgba(0, 229, 255, 0.1)" strokeWidth="1" />
            <line x1="320" y1="180" x2="180" y2="120" stroke="rgba(0, 229, 255, 0.1)" strokeWidth="1" />
            <line x1="280" y1="60" x2="180" y2="120" stroke="rgba(37, 99, 235, 0.1)" strokeWidth="1" />

            {/* Dynamic Animated Attack Line */}
            <path
              d={`M${activeAttackLine.x1},${activeAttackLine.y1} Q${(activeAttackLine.x1 + activeAttackLine.x2) / 2},${(activeAttackLine.y1 + activeAttackLine.y2) / 2 - 40} ${activeAttackLine.x2},${activeAttackLine.y2}`}
              stroke="rgba(0, 229, 255, 0.6)"
              strokeWidth="2"
              strokeDasharray="6, 6"
              className="animate-[dash_6s_linear_infinite]"
            />
          </svg>

          {/* Pulse Nodes representing geographic targets */}
          <div className="absolute top-[32%] left-[12%] group" title="Zone 1 - Gateway">
            <span className="absolute inline-flex h-6 w-6 rounded-full bg-cyan-500/30 animate-ping -left-1.5 -top-1.5"></span>
            <div className="relative w-3 h-3 rounded-full bg-cyber-cyan shadow-[0_0_12px_#00E5FF]"></div>
          </div>

          <div className="absolute top-[72%] left-[80%]" title="Zone 2 - Primary DB">
            <span className="absolute inline-flex h-6 w-6 rounded-full bg-blue-500/30 animate-ping -left-1.5 -top-1.5"></span>
            <div className="relative w-3 h-3 rounded-full bg-cyber-blue shadow-[0_0_12px_#3B82F6]"></div>
          </div>

          <div className="absolute top-[48%] left-[45%]" title="Zone 3 - Auth Servers">
            <span className="absolute inline-flex h-5 w-5 rounded-full bg-purple-500/30 animate-ping -left-1.5 -top-1.5"></span>
            <div className="relative w-2.5 h-2.5 rounded-full bg-purple-400 shadow-[0_0_8px_#C084FC]"></div>
          </div>

          <div className="absolute top-[24%] left-[70%]" title="Zone 4 - Cloud Backups">
            <span className="absolute inline-flex h-5 w-5 rounded-full bg-amber-500/30 animate-ping -left-1.5 -top-1.5"></span>
            <div className="relative w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#FBBF24]"></div>
          </div>

          {/* Legend and stats panel inside map */}
          <div className="absolute bottom-3 left-3 right-3 bg-dark-900/95 border border-white/10 px-3 py-2 rounded-lg text-[10px] text-gray-400 flex justify-between items-center backdrop-blur-md">
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyber-cyan inline-block shadow-[0_0_5px_#00E5FF]"></span>
                <span>แฮกเกอร์โจมตี</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyber-blue inline-block shadow-[0_0_5px_#3B82F6]"></span>
                <span>เกราะป้องกัน</span>
              </div>
            </div>
            <div className="text-cyber-cyan font-mono animate-pulse font-bold">
              SYS_ACTIVE: OK
            </div>
          </div>
        </div>

        {/* Real-time Telemetry Stats Row */}
        <div className="mt-4 grid grid-cols-2 gap-3 text-center text-xs">
          <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col justify-center">
            <div className="text-gray-400 text-[11px] mb-0.5 font-prompt">ตรวจจับและบล็อกความเสี่ยง (24 ชม.)</div>
            <div className="text-xl font-extrabold text-cyber-cyan font-mono tracking-tight">
              {cumulativeAttacks.toLocaleString()} ครั้ง
            </div>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col justify-center">
            <div className="text-gray-400 text-[11px] mb-0.5 font-prompt">อัตราการปกป้องสำเร็จ</div>
            <div className="text-xl font-extrabold text-emerald-400 font-mono tracking-tight">100.00%</div>
          </div>
        </div>
      </div>

      {/* Terminal Intercept Logger */}
      <div className="mt-5 bg-dark-950 rounded-xl p-4 border border-white/10 flex-grow flex flex-col justify-between max-h-[160px]">
        <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-cyber-cyan" />
            <span className="text-xs font-mono font-bold text-white tracking-wider">THREAT MONITOR SHELL</span>
          </div>
          <span className="text-[10px] font-mono text-gray-500">v4.1-defense</span>
        </div>

        <div
          ref={terminalRef}
          className="overflow-y-auto space-y-1.5 font-mono text-[11px] scrollbar-hide h-[100px] pr-1 leading-normal"
        >
          {logs.map((log) => {
            const statusConfig = MOCK_STATUSES.find(s => s.text === log.status) || MOCK_STATUSES[0];
            return (
              <div key={log.id} className="text-gray-300 flex flex-wrap items-center gap-x-1">
                <span className="text-gray-500">[{log.time}]</span>
                <span className="text-cyber-cyan font-semibold">{log.source}</span>
                <span className="text-gray-400">→</span>
                <span className="text-cyber-blue font-semibold">{log.target}</span>
                <span className="text-gray-400">({log.type}):</span>
                <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold border ${statusConfig.color}`}>
                  {log.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
