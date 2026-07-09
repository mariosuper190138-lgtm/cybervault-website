import React, { useState, useEffect } from "react";
import { Report } from "../types";
import { 
  ShieldAlert, Send, Search, Filter, Calendar, User, 
  PhoneCall, AlertCircle, CheckCircle, FileWarning, Eye, Printer, Download, FileText
} from "lucide-react";

const SEEDED_REPORTS: Report[] = [
  {
    id: "REP-1049",
    type: "ฟิชชิ่ง (Phishing)",
    description: "ตรวจพบแคมเปญส่ง SMS แอบอ้างธนาคารสีม่วง เพื่อขอข้อมูลส่วนตัวและรหัส OTP ทางลิงก์แนบ โดยลิงก์นำไปยังเว็บเพจปลอมที่มีความใกล้เคียงกับเว็บจริงมาก แนะนำให้ตรวจสอบ URL สะกดอย่างถูกต้องก่อนเข้าใช้งาน",
    date: "2026-07-09 11:30",
    reporterName: "สมชาย แสนดี",
    contact: "somchai@gmail.com",
    status: "broadcasted",
    evidenceCount: 2,
    urgency: "urgent",
  },
  {
    id: "REP-1048",
    type: "หลอกลวง / แก๊งคอลเซ็นเตอร์",
    description: "เบอร์ติดต่อหมายเลข +66-89-123-xxxx อ้างตัวเป็นเจ้าหน้าที่กรมศุลกากร แจ้งเรื่องพัสดุตกค้างและติดกฎหมายฟอกเงิน พยายามเกลี้ยกล่อมให้แอดไลน์เพื่อโอนเงินตรวจสอบยอด ผู้แจ้งได้บันทึกเสียงและแจ้งเบอร์เพื่อขึ้นระบบระงับ",
    date: "2026-07-09 09:15",
    reporterName: "ผู้ไม่ประสงค์ออกนาม",
    contact: "N/A",
    status: "analyzing",
    evidenceCount: 1,
    urgency: "normal",
  },
  {
    id: "REP-1047",
    type: "มัลแวร์เรียกค่าไถ่ (Ransomware)",
    description: "เซิร์ฟเวอร์ระบบบัญชีโรงงานอุตสาหกรรมในจังหวัดระยอง โดนล็อกไฟล์สกุล .locky มีการทิ้งข้อความเรียกค่าไถ่เป็นจำนวน 1.5 BTC ตอนนี้ทีมไอทีปิดกั้นระบบเครือข่ายภายในแล้วเพื่อป้องกันการกระจายวงกว้าง",
    date: "2026-07-08 15:40",
    reporterName: "ฝ่ายเทคโนโลยีสารสนเทศ บจก.สยามรุ่งเรือง",
    contact: "it_admin@siamrun.co.th",
    status: "resolved",
    evidenceCount: 3,
    urgency: "critical",
  }
];

export function ReportSystem() {
  const [reports, setReports] = useState<Report[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterUrgency, setFilterUrgency] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isExportOpen, setIsExportOpen] = useState(false);

  // Form states
  const [type, setType] = useState("ฟิชชิ่ง (Phishing)");
  const [description, setDescription] = useState("");
  const [reporterName, setReporterName] = useState("");
  const [contact, setContact] = useState("");
  const [urgency, setUrgency] = useState<"normal" | "urgent" | "critical">("normal");
  const [anonymous, setAnonymous] = useState(false);
  const [evidenceFiles, setEvidenceFiles] = useState<string[]>([]);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Selected report details modal
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  // Load from localStorage or seed
  useEffect(() => {
    const saved = localStorage.getItem("cybervault_reports");
    if (saved) {
      try {
        setReports(JSON.parse(saved));
      } catch (e) {
        setReports(SEEDED_REPORTS);
      }
    } else {
      setReports(SEEDED_REPORTS);
      localStorage.setItem("cybervault_reports", JSON.stringify(SEEDED_REPORTS));
    }
  }, []);

  // Save report helper
  const handleAddReport = (newReport: Report) => {
    const updated = [newReport, ...reports];
    setReports(updated);
    localStorage.setItem("cybervault_reports", JSON.stringify(updated));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    const newReport: Report = {
      id: `REP-${Math.floor(1000 + Math.random() * 9000)}`,
      type,
      description,
      date: new Date().toISOString().replace("T", " ").slice(0, 16),
      reporterName: anonymous ? "ผู้ไม่ประสงค์ออกนาม" : reporterName || "ผู้ไม่ประสงค์ออกนาม",
      contact: anonymous ? "N/A" : contact || "N/A",
      status: "pending",
      evidenceCount: evidenceFiles.length || Math.floor(Math.random() * 2),
      urgency,
    };

    handleAddReport(newReport);
    setSubmitSuccess(true);
    
    // Clear form
    setDescription("");
    setReporterName("");
    setContact("");
    setEvidenceFiles([]);
    setUrgency("normal");
    setAnonymous(false);

    // Timeout alert
    setTimeout(() => {
      setSubmitSuccess(false);
    }, 5000);
  };

  // Filter reports
  const filteredReports = reports.filter((rep) => {
    // Search both standard fields and status (translated/raw)
    const matchesSearch = 
      rep.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rep.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rep.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rep.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (rep.status === "pending" && "รอรับเรื่อง pending".includes(searchTerm.toLowerCase())) ||
      (rep.status === "analyzing" && "กำลังวิเคราะห์ภัย analyzing".includes(searchTerm.toLowerCase())) ||
      (rep.status === "resolved" && "เฝ้าระวังแล้ว resolved".includes(searchTerm.toLowerCase())) ||
      (rep.status === "broadcasted" && "เตือนภัยสู่สาธารณะ broadcasted".includes(searchTerm.toLowerCase()));
    
    const matchesType = filterType === "all" || rep.type.toLowerCase().includes(filterType.toLowerCase());
    const matchesUrgency = filterUrgency === "all" || rep.urgency === filterUrgency;
    const matchesStatus = filterStatus === "all" || rep.status === filterStatus;

    return matchesSearch && matchesType && matchesUrgency && matchesStatus;
  });

  const getUrgencyBadge = (u: "normal" | "urgent" | "critical") => {
    switch (u) {
      case "critical":
        return <span className="bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-0.5 rounded text-xs font-semibold">วิกฤต (Critical)</span>;
      case "urgent":
        return <span className="bg-orange-500/20 text-orange-400 border border-orange-500/30 px-2 py-0.5 rounded text-xs font-semibold">เร่งด่วน (Urgent)</span>;
      default:
        return <span className="bg-blue-500/20 text-blue-400 border border-blue-500/30 px-2 py-0.5 rounded text-xs font-semibold font-prompt">ปกติ (Normal)</span>;
    }
  };

  const getStatusBadge = (s: "pending" | "analyzing" | "resolved" | "broadcasted") => {
    switch (s) {
      case "pending":
        return (
          <span className="flex items-center gap-1 text-[11px] font-semibold text-gray-400 bg-gray-500/10 border border-gray-500/20 px-2 py-0.5 rounded">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-pulse"></span>
            รอรับเรื่อง (Pending)
          </span>
        );
      case "analyzing":
        return (
          <span className="flex items-center gap-1 text-[11px] font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
            กำลังวิเคราะห์ภัย
          </span>
        );
      case "resolved":
        return (
          <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
            <CheckCircle className="w-3 h-3" />
            เฝ้าระวังแล้ว (Resolved)
          </span>
        );
      case "broadcasted":
        return (
          <span className="flex items-center gap-1 text-[11px] font-semibold text-cyber-cyan bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded">
            <ShieldAlert className="w-3 h-3 animate-pulse" />
            เตือนภัยสู่สาธารณะแล้ว
          </span>
        );
    }
  };

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      {/* Report Form Component (ฝั่งซ้าย) */}
      <div className="lg:col-span-5 bg-glass rounded-2xl p-6 border border-white/5 card-glow relative">
        <div className="absolute top-0 right-0 w-20 h-20 bg-cyber-cyan/5 rounded-full blur-2xl pointer-events-none"></div>
        <div className="flex items-center gap-2 mb-4">
          <ShieldAlert className="w-5 h-5 text-cyber-cyan" />
          <h3 className="text-xl font-bold text-white">แบบฟอร์มแจ้งเหตุภัยไซเบอร์</h3>
        </div>
        <p className="text-xs text-gray-400 mb-6 leading-relaxed">
          หากท่านพบลักษณะข้อความหลอกลวง ลิงก์ฟิชชิ่ง หรือเซิร์ฟเวอร์โดนเรียกค่าไถ่ สามารถแจ้งข้อมูลเข้ามาที่ศูนย์ CyberVault ของเราได้ทันที ข้อมูลจะถูกส่งถึงผู้เชี่ยวชาญเพื่อวิเคราะห์และเฝ้าระวังป้องกันในระดับประเทศ
        </p>

        {submitSuccess && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 mb-6 flex items-start gap-3 text-emerald-400 text-xs leading-relaxed animate-fade-in">
            <CheckCircle className="w-5 h-5 shrink-0 text-emerald-400 mt-0.5" />
            <div>
              <p className="font-bold mb-0.5 text-[13px]">แจ้งข้อมูลภัยคุกคามสำเร็จ!</p>
              <p>ระบบได้เก็บรายงานของท่านและส่งต่อไปยังห้องปฏิบัติการ SOC เรียบร้อยแล้ว ขอบคุณที่ช่วยร่วมสร้างความปลอดภัยให้แก่สังคมดิจิทัลไทย</p>
            </div>
          </div>
        )}

        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs text-gray-300 font-medium">ประเภทภัยคุกคาม <span className="text-red-400">*</span></label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-dark-950/80 border border-cyber-cyan/20 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyber-cyan font-prompt"
            >
              <option value="ฟิชชิ่ง (Phishing) / ลิงก์ปลอม">ฟิชชิ่ง (Phishing) / ลิงก์ปลอม</option>
              <option value="มัลแวร์เรียกค่าไถ่ (Ransomware)">มัลแวร์เรียกค่าไถ่ (Ransomware)</option>
              <option value="หลอกลวง / แก๊งคอลเซ็นเตอร์">หลอกลวง / แก๊งคอลเซ็นเตอร์</option>
              <option value="การโจมตีระบบแบบ DDoS Attack">การโจมตีระบบแบบ DDoS Attack</option>
              <option value="โดนเจาะระบบ / ขโมยบัญชีผู้ใช้">โดนเจาะระบบ / ขโมยบัญชีผู้ใช้</option>
              <option value="อื่นๆ (ระบุในรายละเอียด)">อื่นๆ (ระบุในรายละเอียด)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between">
              <label className="text-xs text-gray-300 font-medium">รายละเอียดของเหตุการณ์ <span className="text-red-400">*</span></label>
              <span className={`text-[10px] ${description.length < 50 ? "text-gray-500" : "text-cyber-cyan"}`}>ความยาว: {description.length}/500</span>
            </div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value.slice(0, 500))}
              required
              rows={4}
              placeholder="ระบุชื่อเว็บไซต์ปลอม เบอร์โทรศัพท์ที่หลอกลวง สกุลไฟล์มัลแวร์ หรือวิธีการที่คนร้ายเข้าโจมตีท่าน..."
              className="w-full bg-dark-950/80 border border-cyber-cyan/20 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyber-cyan font-prompt placeholder-gray-600 leading-relaxed"
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs text-gray-300 font-medium">ระดับความเร่งด่วน</label>
              <div className="flex gap-2">
                {(["normal", "urgent", "critical"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setUrgency(lvl)}
                    className={`flex-1 text-[11px] py-2 rounded-lg border font-medium transition-colors ${
                      urgency === lvl
                        ? lvl === "critical"
                          ? "bg-red-500/20 text-red-400 border-red-500/50 shadow-sm shadow-red-500/10"
                          : lvl === "urgent"
                          ? "bg-orange-500/20 text-orange-400 border-orange-500/50 shadow-sm shadow-orange-500/10"
                          : "bg-blue-500/20 text-cyber-cyan border-cyber-cyan/50 shadow-sm shadow-cyber-cyan/10"
                        : "bg-white/5 border-white/5 text-gray-400 hover:bg-white/10"
                    }`}
                  >
                    {lvl === "critical" ? "วิกฤต" : lvl === "urgent" ? "เร่งด่วน" : "ปกติ"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 flex flex-col justify-end">
              <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-gray-300 py-1">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                  className="rounded bg-dark-950 border-cyber-cyan/30 text-cyber-cyan focus:ring-0 focus:ring-offset-0"
                />
                <span>รายงานแบบไม่ระบุตนเอง</span>
              </label>
            </div>
          </div>

          {!anonymous && (
            <div className="grid grid-cols-2 gap-4 animate-fade-in">
              <div className="space-y-1.5">
                <label className="text-xs text-gray-300 font-medium flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-gray-400" />
                  ชื่อผู้แจ้ง (ระบุตัวตน)
                </label>
                <input
                  type="text"
                  value={reporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                  placeholder="ชื่อ-นามสกุล ของท่าน"
                  className="w-full bg-dark-950/80 border border-cyber-cyan/20 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyber-cyan font-prompt"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-gray-300 font-medium flex items-center gap-1">
                  <PhoneCall className="w-3.5 h-3.5 text-gray-400" />
                  ช่องทางติดต่อกลับ (อีเมล/เบอร์)
                </label>
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="อีเมล หรือ เบอร์โทร"
                  className="w-full bg-dark-950/80 border border-cyber-cyan/20 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyber-cyan font-prompt"
                />
              </div>
            </div>
          )}

          {/* Simulated File Upload Drag & Drop Dropzone */}
          <div className="space-y-1.5">
            <label className="text-xs text-gray-300 font-medium">แนบไฟล์หลักฐาน (ภาพสกรีนช็อต/ไฟล์ตัวอย่างภัย)</label>
            <div 
              onClick={() => {
                // Simulate adding a mock evidence file
                const mockFiles = ["screenshot_alert_sms.png", "phishing_email_header.txt", "ransom_note_sample.pdf"];
                if (evidenceFiles.length < 3) {
                  const nextFile = mockFiles[evidenceFiles.length];
                  setEvidenceFiles([...evidenceFiles, nextFile]);
                }
              }}
              className="border border-dashed border-cyber-cyan/20 hover:border-cyber-cyan/50 hover:bg-cyber-cyan/5 rounded-xl p-4 text-center cursor-pointer transition-all duration-300 select-none bg-dark-950/40"
            >
              <FileWarning className="w-6 h-6 text-cyber-cyan mx-auto mb-1.5" />
              <p className="text-xs text-gray-300">คลิกเพื่ออัปโหลดหรือวางไฟล์ภาพหลักฐาน</p>
              <p className="text-[10px] text-gray-500 mt-1">อัปโหลดได้สูงสุด 3 ไฟล์ (PNG, JPG, TXT, PDF)</p>
            </div>

            {evidenceFiles.length > 0 && (
              <div className="flex gap-2 flex-wrap mt-2">
                {evidenceFiles.map((file, i) => (
                  <span key={i} className="bg-white/5 border border-white/10 px-2.5 py-1 rounded text-[10px] text-cyber-cyan flex items-center gap-1.5">
                    <span>📄 {file}</span>
                    <button 
                      type="button" 
                      onClick={(e) => {
                        e.stopPropagation();
                        setEvidenceFiles(evidenceFiles.filter((_, idx) => idx !== i));
                      }}
                      className="text-red-400 hover:text-red-300 font-bold"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cyber-cyan to-cyber-blue text-white py-3 rounded-xl font-semibold text-xs btn-glow flex items-center justify-center gap-2 hover:scale-[1.01] transition-transform active:scale-[0.99] cursor-pointer"
          >
            <Send className="w-4 h-4" /> ส่งรายงานแจ้งเหตุคุกคาม
          </button>
        </form>
      </div>

      {/* Public Threats Warning Board (ฝั่งขวา) */}
      <div className="lg:col-span-7 bg-glass rounded-2xl p-6 border border-white/5 card-glow h-full flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap gap-4 items-center justify-between mb-4 pb-3 border-b border-white/10">
            <div>
              <h3 className="text-xl font-bold text-white">ศูนย์เฝ้าระวังภัยพิบัติทางไซเบอร์</h3>
              <p className="text-xs text-gray-400 mt-0.5">รวมการแจ้งเหตุการณ์คุกคามที่พบและได้รับการคัดกรองเพื่อความมั่นคงปลอดภัย</p>
            </div>
            {/* Live Indicator Pulse and Export Button */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs text-cyber-cyan">
                <span className="w-2.5 h-2.5 rounded-full bg-cyber-cyan inline-block animate-ping"></span>
                <span className="font-semibold">อัปเดตเรียลไทม์</span>
              </div>
              <button
                onClick={() => setIsExportOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyber-cyan/10 hover:bg-cyber-cyan/25 text-cyber-cyan border border-cyber-cyan/30 text-[11px] font-bold transition-all duration-200 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" /> ส่งออกรายงาน (Print/PDF)
              </button>
            </div>
          </div>

          {/* Search and Filters Bar */}
          <div className="grid grid-cols-12 gap-3 mb-6">
            <div className="col-span-12 md:col-span-3 relative">
              <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="ค้นหารหัส หรือคำสำคัญ..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-dark-950/80 border border-cyber-cyan/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-cyber-cyan font-prompt placeholder-gray-500"
              />
            </div>
            
            <div className="col-span-12 sm:col-span-4 md:col-span-3">
              <div className="flex items-center gap-1 bg-dark-950/60 border border-cyber-cyan/10 rounded-xl px-2">
                <Filter className="w-3.5 h-3.5 text-gray-500" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full bg-transparent border-none text-xs text-gray-300 py-2 focus:outline-none font-prompt cursor-pointer"
                >
                  <option value="all">ทุกประเภทภัย</option>
                  <option value="ฟิชชิ่ง">ฟิชชิ่ง</option>
                  <option value="มัลแวร์">มัลแวร์</option>
                  <option value="หลอกลวง">แก๊งคอลเซ็นเตอร์</option>
                  <option value="DDoS">DDoS Attack</option>
                  <option value="เจาะระบบ">เจาะระบบ / ขโมยบัญชี</option>
                </select>
              </div>
            </div>

            <div className="col-span-12 sm:col-span-4 md:col-span-3">
              <select
                value={filterUrgency}
                onChange={(e) => setFilterUrgency(e.target.value)}
                className="w-full bg-dark-950/60 border border-cyber-cyan/10 rounded-xl px-3 py-2 text-xs text-gray-300 focus:outline-none font-prompt cursor-pointer"
              >
                <option value="all">ทุกระดับภัย</option>
                <option value="normal">ระดับปกติ</option>
                <option value="urgent">ระดับเร่งด่วน</option>
                <option value="critical">ระดับวิกฤต</option>
              </select>
            </div>

            <div className="col-span-12 sm:col-span-4 md:col-span-3">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full bg-dark-950/60 border border-cyber-cyan/10 rounded-xl px-3 py-2 text-xs text-gray-300 focus:outline-none font-prompt cursor-pointer"
              >
                <option value="all">ทุกสถานะภัย</option>
                <option value="pending">รอรับเรื่อง</option>
                <option value="analyzing">กำลังวิเคราะห์ภัย</option>
                <option value="resolved">เฝ้าระวังแล้ว</option>
                <option value="broadcasted">เตือนภัยสาธารณะ</option>
              </select>
            </div>
          </div>

          {/* Bulletins Feed */}
          <div className="space-y-4 max-h-[480px] overflow-y-auto pr-1 scrollbar-hide">
            {filteredReports.length === 0 ? (
              <div className="text-center py-16 text-gray-500 text-xs">
                <AlertCircle className="w-10 h-10 text-gray-600 mx-auto mb-3" />
                ไม่พบเหตุการณ์แจ้งเตือนที่ตรงกับตัวกรองของท่านในขณะนี้
              </div>
            ) : (
              filteredReports.map((rep) => (
                <div
                  key={rep.id}
                  className="bg-dark-950/50 hover:bg-dark-900/60 border border-white/5 hover:border-cyber-cyan/20 rounded-xl p-4 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-cyber-cyan font-mono text-xs font-bold tracking-wider">{rep.id}</span>
                        <span className="text-white font-bold text-xs">{rep.type}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {getUrgencyBadge(rep.urgency)}
                        {getStatusBadge(rep.status)}
                      </div>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed mb-3 line-clamp-2">
                      {rep.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/5 pt-2 mt-1">
                    <div className="flex items-center gap-4 text-[10px] text-gray-500">
                      <span className="flex items-center gap-1 font-prompt">
                        <Calendar className="w-3.5 h-3.5" />
                        {rep.date}
                      </span>
                      <span className="flex items-center gap-1 font-prompt">
                        <User className="w-3.5 h-3.5" />
                        โดย: {rep.reporterName}
                      </span>
                    </div>

                    <button
                      onClick={() => setSelectedReport(rep)}
                      className="text-cyber-cyan hover:text-white flex items-center gap-1 text-[11px] font-semibold transition-colors duration-200 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" /> รายละเอียดฉบับเต็ม
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 text-center text-[11px] text-gray-500 font-prompt">
          * ความปลอดภัยร่วมกัน: ข้อมูลทั้งหมดจะได้รับการกลั่นกรองทางเทคนิคก่อนการเปิดเผย หากเป็นรายงานส่วนบุคคลและไม่กระทบวงกว้างทาง CyberVault จะปิดบังข้อมูล PII ทั้งหมด 100%
        </div>
      </div>

      {/* Selected Report Details Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-dark-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-dark-900 border border-cyber-cyan/30 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl shadow-cyber-cyan/5">
            {/* Header */}
            <div className="bg-dark-950/80 px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-cyber-cyan font-mono font-bold text-sm tracking-wider">{selectedReport.id}</span>
                <h4 className="text-sm font-bold text-white font-prompt">{selectedReport.type}</h4>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                className="text-gray-400 hover:text-white font-bold text-lg cursor-pointer"
              >
                ×
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5 text-xs text-gray-400 font-prompt">
                  <Calendar className="w-4 h-4 text-cyber-cyan" />
                  วันที่ลงบันทึก: {selectedReport.date}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-400 font-prompt">
                  <User className="w-4 h-4 text-cyber-cyan" />
                  ผู้แจ้ง: {selectedReport.reporterName}
                </div>
                {selectedReport.contact !== "N/A" && (
                  <div className="flex items-center gap-1.5 text-xs text-gray-400 font-prompt">
                    <PhoneCall className="w-4 h-4 text-cyber-cyan" />
                    ช่องทางติดต่อ: {selectedReport.contact}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 bg-dark-950/50 p-3 rounded-xl border border-white/5">
                <div>
                  <span className="text-[10px] text-gray-500 block">ความเร่งด่วนของสถานการณ์</span>
                  <div className="mt-1">{getUrgencyBadge(selectedReport.urgency)}</div>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 block">สถานะการกลั่นกรองภัยคุกคาม</span>
                  <div className="mt-1">{getStatusBadge(selectedReport.status)}</div>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs text-gray-400 font-bold font-prompt block">รายละเอียดสถานการณ์ / ข้อสรุปจากศูนย์ SOC:</span>
                <div className="bg-dark-950/90 border border-white/10 rounded-xl p-4 text-xs text-gray-200 leading-relaxed max-h-[220px] overflow-y-auto">
                  {selectedReport.description}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500 border-t border-white/5 pt-4">
                <span>จำนวนไฟล์แนบหลักฐาน: {selectedReport.evidenceCount} ไฟล์</span>
                <span className="text-cyber-cyan font-mono">CyberVault Secure Intel System</span>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="bg-dark-950/80 px-6 py-4 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setSelectedReport(null)}
                className="px-5 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-white font-medium transition-colors cursor-pointer font-prompt"
              >
                ปิดหน้าต่างรายละเอียด
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Export / Print Preview Modal */}
      {isExportOpen && (
        <div className="fixed inset-0 bg-dark-950/90 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in no-print-overlay">
          <div className="bg-dark-900 border border-cyber-cyan/30 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl shadow-cyber-cyan/10">
            
            {/* Header controls (hidden in print) */}
            <div className="bg-dark-950/80 px-6 py-4 border-b border-white/10 flex items-center justify-between no-print">
              <div className="flex items-center gap-2">
                <Printer className="w-5 h-5 text-cyber-cyan" />
                <h4 className="text-sm font-bold text-white font-prompt">ตัวอย่างก่อนพิมพ์และส่งออกรายงาน (Print & PDF Export)</h4>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-cyber-cyan to-cyber-blue hover:from-cyber-cyan/80 hover:to-cyber-blue/80 text-white text-xs font-semibold shadow-md cursor-pointer transition-all duration-200"
                >
                  <Printer className="w-4 h-4" /> พิมพ์หรือบันทึกเป็น PDF
                </button>
                <button
                  onClick={() => setIsExportOpen(false)}
                  className="px-4 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 transition-colors cursor-pointer"
                >
                  ปิดหน้าต่าง
                </button>
              </div>
            </div>

            {/* Scrollable Printable Area wrapper (scrolling in screen view, full height when printed) */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-950/60 text-gray-100">
              {/* This is the actual container targeted for print styling */}
              <div id="printable-area" className="bg-white text-gray-900 p-8 rounded-xl shadow-xl max-w-4xl mx-auto font-prompt border border-gray-200">
                
                {/* Embedded Print CSS to hide everything else on standard browser print */}
                <style dangerouslySetInnerHTML={{ __html: `
                  @media print {
                    /* Hide everything in the document */
                    body * {
                      visibility: hidden !important;
                    }
                    /* Show only our targeted printable-area */
                    #printable-area, #printable-area * {
                      visibility: visible !important;
                    }
                    /* Reset absolute position to fill page cleanly */
                    #printable-area {
                      position: absolute !important;
                      left: 0 !important;
                      top: 0 !important;
                      width: 100% !important;
                      margin: 0 !important;
                      padding: 15mm !important;
                      box-shadow: none !important;
                      border: none !important;
                      background: white !important;
                      color: black !important;
                      font-size: 11pt !important;
                    }
                    /* Hide screen controls and header scrollbars */
                    .no-print, .no-print-overlay {
                      display: none !important;
                    }
                  }
                ` }} />

                {/* Print Header */}
                <div className="border-b-4 border-blue-900 pb-5 mb-6 flex justify-between items-start">
                  <div>
                    <h1 className="text-2xl font-extrabold text-blue-950 uppercase tracking-tight">CyberVault Sentinel</h1>
                    <p className="text-xs text-blue-800 font-bold uppercase tracking-wider mt-0.5">ศูนย์วิเคราะห์ความมั่นคงปลอดภัยสารสนเทศระดับสากล (SOC Command Center)</p>
                    <p className="text-[11px] text-gray-500 mt-1">สำนักงานบริหารจัดการข้อมูลและเฝ้าระวังภัยทางไซเบอร์</p>
                  </div>
                  <div className="text-right">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1.5 rounded text-xs font-bold uppercase border border-blue-200 tracking-wider">
                      Official Security Registry
                    </span>
                    <p className="text-[10px] text-gray-500 mt-2 font-mono">DOC-ID: CV-{Math.floor(100000 + Math.random() * 900000)}</p>
                  </div>
                </div>

                {/* Title */}
                <div className="text-center mb-8">
                  <h2 className="text-xl font-bold text-gray-800">รายงานสรุปสถานการณ์และสถิติภัยคุกคามทางไซเบอร์</h2>
                  <p className="text-xs text-gray-500 mt-1">เอกสารประมวลผลข้อมูลการแจ้งเหตุที่บันทึกในระบบฐานข้อมูลเว็บบราวเซอร์ (localStorage)</p>
                </div>

                {/* Report Metadata */}
                <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg border border-gray-200 text-xs mb-6 text-gray-800">
                  <div>
                    <p className="text-gray-500 font-medium">วันและเวลาที่ออกรายงาน:</p>
                    <p className="font-bold text-gray-800 mt-0.5">{new Date().toLocaleString("th-TH")}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 font-medium">ประเภทภัยคุกคามที่เลือกแสดง:</p>
                    <p className="font-bold text-gray-800 mt-0.5">
                      {filterType === "all" ? "ทุกประเภท (All Classes)" : filterType} 
                      {filterUrgency !== "all" && ` / ความเร่งด่วน: ${filterUrgency === "critical" ? "วิกฤต" : filterUrgency === "urgent" ? "เร่งด่วน" : "ปกติ"}`}
                      {filterStatus !== "all" && ` / สถานะ: ${filterStatus}`}
                    </p>
                  </div>
                </div>

                {/* Quantitative Summary Widget Box */}
                <div className="mb-6">
                  <h3 className="text-xs font-bold uppercase text-gray-600 tracking-wider mb-2">บทสรุปทางสถิติ (Statistical Overview)</h3>
                  <div className="grid grid-cols-4 gap-3">
                    <div className="bg-blue-50/50 border border-blue-100 p-3 rounded text-center">
                      <div className="text-[10px] text-gray-500 uppercase font-semibold">ภัยคุกคามรวม</div>
                      <div className="text-lg font-bold text-blue-900 mt-0.5">{reports.length} รายการ</div>
                    </div>
                    <div className="bg-red-50/50 border border-red-100 p-3 rounded text-center">
                      <div className="text-[10px] text-red-500 uppercase font-semibold">ระดับวิกฤต/เร่งด่วน</div>
                      <div className="text-lg font-bold text-red-900 mt-0.5">
                        {reports.filter(r => r.urgency === "critical" || r.urgency === "urgent").length} รายการ
                      </div>
                    </div>
                    <div className="bg-amber-50/50 border border-amber-100 p-3 rounded text-center">
                      <div className="text-[10px] text-amber-600 uppercase font-semibold">กำลังดำเนินการ</div>
                      <div className="text-lg font-bold text-amber-900 mt-0.5">
                        {reports.filter(r => r.status === "analyzing" || r.status === "pending").length} รายการ
                      </div>
                    </div>
                    <div className="bg-emerald-50/50 border border-emerald-100 p-3 rounded text-center">
                      <div className="text-[10px] text-emerald-600 uppercase font-semibold">จัดการเสร็จสิ้น</div>
                      <div className="text-lg font-bold text-emerald-900 mt-0.5">
                        {reports.filter(r => r.status === "resolved" || r.status === "broadcasted").length} รายการ
                      </div>
                    </div>
                  </div>
                </div>

                {/* Filtered Reports Registry List Table */}
                <div className="mb-8">
                  <h3 className="text-xs font-bold uppercase text-gray-600 tracking-wider mb-2">ตารางรายการความผิดปกติและภัยคุกคาม ({filteredReports.length} รายการที่ตรงเงื่อนไข)</h3>
                  
                  {filteredReports.length === 0 ? (
                    <div className="border border-gray-200 rounded p-6 text-center text-xs text-gray-500 bg-gray-50">
                      ไม่มีภัยคุกคามใดที่ตรงกับเงื่อนไขการค้นหา/การกรองในรายงานนี้
                    </div>
                  ) : (
                    <div className="overflow-x-auto border border-gray-200 rounded-lg">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-gray-100 text-gray-700 uppercase tracking-wider border-b border-gray-200">
                            <th className="p-3 font-semibold text-[10px] border-r border-gray-200 w-16">รหัส</th>
                            <th className="p-3 font-semibold text-[10px] border-r border-gray-200 w-24">วัน-เวลา</th>
                            <th className="p-3 font-semibold text-[10px] border-r border-gray-200 w-36">ประเภทภัย</th>
                            <th className="p-3 font-semibold text-[10px] border-r border-gray-200 w-20">ความเร่งด่วน</th>
                            <th className="p-3 font-semibold text-[10px] border-r border-gray-200 w-28">สถานะ</th>
                            <th className="p-3 font-semibold text-[10px]">รายละเอียดและคำอธิบาย</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredReports.map((rep) => (
                            <tr key={rep.id} className="border-b border-gray-200 hover:bg-gray-50/50 text-gray-800">
                              <td className="p-3 font-bold text-blue-900 border-r border-gray-200 font-mono">{rep.id}</td>
                              <td className="p-3 text-gray-600 border-r border-gray-200 font-mono">{rep.date}</td>
                              <td className="p-3 font-medium text-gray-800 border-r border-gray-200">{rep.type}</td>
                              <td className="p-3 border-r border-gray-200">
                                <span className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                                  rep.urgency === "critical" 
                                    ? "bg-red-100 text-red-800 border border-red-200" 
                                    : rep.urgency === "urgent" 
                                    ? "bg-orange-100 text-orange-800 border border-orange-200" 
                                    : "bg-blue-100 text-blue-800 border border-blue-200"
                                }`}>
                                  {rep.urgency === "critical" ? "วิกฤต" : rep.urgency === "urgent" ? "เร่งด่วน" : "ปกติ"}
                                </span>
                              </td>
                              <td className="p-3 border-r border-gray-200">
                                <span className="font-medium text-gray-700">
                                  {rep.status === "pending" && "รอรับเรื่อง (Pending)"}
                                  {rep.status === "analyzing" && "กำลังวิเคราะห์ (Analyzing)"}
                                  {rep.status === "resolved" && "เฝ้าระวังแล้ว (Resolved)"}
                                  {rep.status === "broadcasted" && "แจ้งเตือนสาธารณะ (Broadcasted)"}
                                </span>
                              </td>
                              <td className="p-3 text-gray-600 leading-relaxed text-[11px] font-prompt max-w-xs">{rep.description}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Signature/Declaration Section */}
                <div className="grid grid-cols-2 gap-8 pt-8 border-t-2 border-gray-200 text-xs text-gray-800">
                  <div>
                    <h4 className="font-bold text-gray-800">ประกาศความปลอดภัย (Information Notice):</h4>
                    <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                      รายงานฉบับนี้จัดพิมพ์ขึ้นโดยระบบ CyberVault Sentinel Security Center ข้อมูลภัยคุกคามได้รับการบันทึกจากผู้ใช้งานในรูปแบบของ Crowdsourced threat intelligence ข้อมูลทางเทคนิคทั้งหมดได้รับการกลั่นกรองและจัดเก็บอย่างถูกวิธี เพื่อช่วยลดความเสี่ยงโดยภาพรวมของระบบนิเวศความมั่นคงปลอดภัยปลอดภัยไซเบอร์
                    </p>
                  </div>
                  <div className="flex flex-col items-center justify-end text-center">
                    <div className="w-48 border-b border-gray-400 mb-2"></div>
                    <p className="font-bold text-gray-800">ผู้รับรองสถิติรายงานภัยคุกคาม</p>
                    <p className="text-[10px] text-gray-500 font-mono mt-0.5">CyberVault Sentinel Automated SOC Center</p>
                    <div className="mt-2 text-[9px] text-blue-800 font-mono tracking-widest uppercase border border-dashed border-blue-300 px-3 py-1 bg-blue-50/30 rounded">
                      VERIFIED REPORT SECURITY STAMP
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
