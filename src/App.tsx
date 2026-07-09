import React, { useState, useEffect } from "react";
import { 
  ShieldCheck, Activity, Globe, ChevronLeft, ChevronRight, AlertTriangle, 
  ShieldAlert, Shield, X, Menu, Terminal, Cpu, Phone, MapPin, Mail, 
  KeyRound, ShieldX, Ban, Network, Users, UserMinus, Info, Check, CheckCircle2, AlertOctagon
} from "lucide-react";

import { Carousel } from "./components/Carousel";
import { ThreatMap } from "./components/ThreatMap";
import { PasswordTester } from "./components/PasswordTester";
import { ReportSystem } from "./components/ReportSystem";
import { ThreatModal } from "./components/ThreatModal";
import { THREATS_DATA } from "./data/threats";
import { Threat, Report } from "./types";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickReportOpen, setQuickReportOpen] = useState(false);
  const [selectedThreat, setSelectedThreat] = useState<Threat | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [scrolled, setScrolled] = useState(false);

  // Quick report form state
  const [quickType, setQuickType] = useState("ฟิชชิ่ง (Phishing)");
  const [quickDesc, setQuickDesc] = useState("");
  const [quickContact, setQuickContact] = useState("");
  const [quickSuccess, setQuickSuccess] = useState(false);

  // Loading Screen simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Scroll tracker & Navbar highlight state
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mouse Move tracking for cursor glow
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Handle Quick Emergency Report Submission
  const handleQuickReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickDesc.trim()) return;

    const newReport: Report = {
      id: `REP-${Math.floor(1000 + Math.random() * 9000)}`,
      type: quickType,
      description: `[รายงานด่วน]: ${quickDesc}`,
      date: new Date().toISOString().replace("T", " ").slice(0, 16),
      reporterName: "ผู้แจ้งเหตุด่วน",
      contact: quickContact || "N/A",
      status: "pending",
      evidenceCount: 1,
      urgency: "critical",
    };

    // Save to localStorage
    const saved = localStorage.getItem("cybervault_reports");
    let reportsList: Report[] = [];
    if (saved) {
      try {
        reportsList = JSON.parse(saved);
      } catch (e) {
        reportsList = [];
      }
    }
    const updated = [newReport, ...reportsList];
    localStorage.setItem("cybervault_reports", JSON.stringify(updated));

    // Force dispatch storage event or refresh page to update ReportSystem
    window.dispatchEvent(new Event("storage"));

    setQuickSuccess(true);
    setQuickDesc("");
    setQuickContact("");

    setTimeout(() => {
      setQuickSuccess(false);
      setQuickReportOpen(false);
      // Scroll to registry automatically so they can see their report in list
      const element = document.getElementById("report");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 2500);
  };

  // Render correct Lucide icon for threats
  const renderThreatIcon = (name: string, className: string) => {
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

  return (
    <div className="font-sans bg-dark-950 text-cyber-gray overflow-x-hidden min-h-screen selection:bg-cyber-cyan/30 selection:text-white">
      
      {/* Scanline Overlay */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
        <div className="scanline w-full"></div>
      </div>

      {/* Interactive Cursor Glow following mouse */}
      <div 
        className="fixed w-[380px] h-[380px] rounded-full bg-radial from-cyber-cyan/15 to-transparent pointer-events-none -translate-x-1/2 -translate-y-1/2 z-[99] opacity-70 transition-opacity duration-300 hidden md:block"
        style={{ left: cursorPos.x, top: cursorPos.y }}
      ></div>

      {/* Loading Screen */}
      {loading && (
        <div className="fixed inset-0 z-[9999] bg-dark-950 flex flex-col items-center justify-center transition-all duration-500">
          <div className="relative mb-6">
            <span className="absolute inline-flex h-16 w-16 rounded-full bg-cyber-cyan/20 animate-ping"></span>
            <div className="w-16 h-16 border-4 border-cyber-cyan/10 border-t-cyber-cyan rounded-full animate-spin"></div>
          </div>
          <h2 className="text-cyber-cyan text-xl font-bold font-prompt tracking-wider uppercase animate-pulse">
            CyberVault Security System
          </h2>
          <p className="text-gray-400 text-xs mt-2 font-prompt">
            กำลังจำลองระบบตรวจจับภัยคุกคามและเชื่อมต่อศูนย์ SOC...
          </p>
        </div>
      )}

      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[4px] bg-gradient-to-r from-cyber-cyan to-cyber-blue z-[9998] transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      ></div>

      {/* Sticky Header / Navigation */}
      <header 
        className={`fixed w-full top-0 left-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-dark-950/90 backdrop-blur-md border-b border-cyber-cyan/15 shadow-lg shadow-cyber-cyan/5 py-3" : "py-5"
        }`}
      >
        <div className="container mx-auto px-5 md:px-8 max-w-7xl">
          <nav className="flex justify-between items-center">
            {/* Logo Group */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-gradient-to-br from-cyber-cyan to-cyber-blue flex items-center justify-center shadow-md shadow-cyber-cyan/15 group-hover:scale-105 transition-transform">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-base md:text-lg font-extrabold text-white tracking-tight font-prompt group-hover:text-cyber-cyan transition-colors">
                  CyberVault
                </h1>
                <p className="text-[10px] text-cyber-cyan font-semibold tracking-[0.2em] uppercase font-mono italic">
                  Sentinel Intelligence v4.0
                </p>
              </div>
            </a>      
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-wider">
              <a href="#home" className="hover:text-cyber-cyan transition-colors py-2 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-cyber-cyan hover:after:w-full after:transition-all after:duration-300">หน้าหลัก</a>
              <a href="#news" className="hover:text-cyber-cyan transition-colors py-2 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-cyber-cyan hover:after:w-full after:transition-all after:duration-300">ศูนย์วิเคราะห์ภัย</a>
              <a href="#threats" className="hover:text-cyber-cyan transition-colors py-2 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-cyber-cyan hover:after:w-full after:transition-all after:duration-300">ภัยคุกคาม</a>
              <a href="#solutions" className="hover:text-cyber-cyan transition-colors py-2 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-cyber-cyan hover:after:w-full after:transition-all after:duration-300">แนวทางป้องกัน</a>
              <a href="#report" className="hover:text-cyber-cyan transition-colors py-2 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-cyber-cyan hover:after:w-full after:transition-all after:duration-300">แจ้งเหตุและสถิติ</a>
            </div>

            {/* Desktop Emergency Button */}
            <button 
              onClick={() => setQuickReportOpen(true)}
              className="hidden md:block btn-glow px-6 py-2.5 rounded-full bg-gradient-to-r from-cyber-cyan to-cyber-blue text-white text-xs font-bold transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] cursor-pointer"
            >
              ⚠️ แจ้งภัยด่วน (Emergency)
            </button>
            
            {/* Mobile Menu Trigger */}
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden text-white hover:text-cyber-cyan transition-colors cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>
          </nav>
        </div>    
      </header>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-dark-950/80 backdrop-blur-md flex justify-end animate-fade-in">
          <div className="w-4/5 max-w-xs bg-dark-900 border-l border-cyber-cyan/15 p-6 flex flex-col justify-between h-full">
            <div>
              <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-cyber-cyan" />
                  <span className="font-extrabold text-white text-base font-prompt">เมนูบริการ</span>
                </div>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-400 hover:text-white p-1 rounded-full cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col gap-5 text-sm font-semibold font-prompt">
                <a href="#home" onClick={() => setMobileMenuOpen(false)} className="hover:text-cyber-cyan transition-colors py-1">หน้าหลัก</a>
                <a href="#news" onClick={() => setMobileMenuOpen(false)} className="hover:text-cyber-cyan transition-colors py-1">ศูนย์วิเคราะห์ภัย</a>
                <a href="#threats" onClick={() => setMobileMenuOpen(false)} className="hover:text-cyber-cyan transition-colors py-1">ภัยคุกคาม</a>
                <a href="#solutions" onClick={() => setMobileMenuOpen(false)} className="hover:text-cyber-cyan transition-colors py-1">แนวทางป้องกัน</a>
                <a href="#report" onClick={() => setMobileMenuOpen(false)} className="hover:text-cyber-cyan transition-colors py-1">แจ้งเหตุและสถิติ</a>
              </div>
            </div>

            <div className="space-y-4">
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  setQuickReportOpen(true);
                }} 
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyber-cyan to-cyber-blue text-white text-xs font-bold tracking-wider uppercase hover:opacity-95"
              >
                ⚠️ แจ้งภัยด่วนทันที
              </button>
              <p className="text-[10px] text-gray-500 text-center font-mono">CyberVault Core Guard v4.1</p>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen pt-32 pb-16 overflow-hidden animated-grid flex items-center">
        {/* Abstract Cosmic Ambient Lightings */}
        <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-cyber-cyan/10 blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-cyber-blue/10 blur-[140px] pointer-events-none"></div>  

        <div className="container mx-auto px-5 md:px-8 max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Hero Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/25 text-cyber-cyan text-xs font-semibold tracking-wider font-prompt uppercase">
                <span className="w-1.5 h-1.5 bg-cyber-cyan rounded-full animate-ping"></span>
                SOC SECURITY CENTER THAILAND
              </div>
              
              <h2 className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold leading-tight tracking-tight text-white font-prompt">
                ปกป้องข้อมูลและธุรกิจ <br />
                <span className="text-gradient glow-text">จากทุกภัยคุกคามออนไลน์</span>
              </h2>

              <p className="text-sm md:text-base text-gray-300 max-w-2xl leading-relaxed font-prompt">
                ศูนย์รับแจ้งและเฝ้าระวังความปลอดภัยทางไซเบอร์ตลอด 24 ชั่วโมง ติดอาวุธความปลอดภัยไซเบอร์ให้แก่องค์กรและตัวคุณ ด้วยเครื่องมือตรวจวัดความปลอดภัยมาตรฐานสากล พร้อมระบบรายงานและอัปเดตสถิติทันเหตุการณ์
              </p>

              {/* Technical Grid Statistics */}
              <div className="flex gap-4 max-w-md pt-2">
                <div className="flex-1 border border-cyber-cyan/20 bg-dark-900/40 p-4 rounded-xl backdrop-blur-sm">
                  <div className="text-[10px] text-cyber-cyan uppercase font-bold mb-1 italic tracking-wider font-mono">Threats Blocked</div>
                  <div className="text-2xl md:text-3xl font-mono font-bold text-white">1,429,082</div>
                </div>
                <div className="flex-1 border border-cyber-blue/20 bg-dark-900/40 p-4 rounded-xl backdrop-blur-sm">
                  <div className="text-[10px] text-cyber-blue uppercase font-bold mb-1 italic tracking-wider font-mono">Response Time</div>
                  <div className="text-2xl md:text-3xl font-mono font-bold text-white">0.42s</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <a 
                  href="#report" 
                  className="px-8 py-3.5 rounded-full bg-gradient-to-r from-cyber-cyan to-cyber-blue text-white font-bold text-sm tracking-wider uppercase hover:scale-[1.03] active:scale-[0.98] transition-transform btn-glow flex items-center gap-2"
                >
                  <Shield className="w-4 h-4" /> ตรวจสอบสถิติและแจ้งภัย
                </a>
                <a 
                  href="#solutions" 
                  className="px-8 py-3.5 rounded-full border border-cyber-cyan/30 hover:bg-cyber-cyan/10 text-gray-200 hover:text-white font-bold text-sm tracking-wider uppercase transition-colors"
                >
                  ทดสอบรหัสผ่าน &gt;
                </a>
              </div>
            </div>      
            
            {/* Hero floating visual badge */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative float">
                <div className="w-72 h-72 rounded-full bg-cyber-cyan/5 blur-3xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                <div className="relative z-10 p-8 rounded-3xl bg-glass border border-white/10 card-glow flex flex-col items-center">
                  <div className="w-48 h-48 rounded-full bg-dark-950/80 flex items-center justify-center border border-cyber-cyan/20 relative shadow-[0_0_30px_rgba(0,229,255,0.15)]">
                    <ShieldCheck className="w-24 h-24 text-cyber-cyan drop-shadow-[0_0_20px_rgba(0,229,255,0.4)]" />
                    {/* Ring details */}
                    <div className="absolute inset-0 border-2 border-dashed border-cyber-cyan/25 rounded-full animate-[spin_40s_linear_infinite]"></div>
                  </div>
                  <h3 className="text-lg font-extrabold mt-6 text-white font-prompt tracking-wide text-center">
                    ความปลอดภัยระดับประเทศ (SOC)
                  </h3>
                  <p className="text-gray-400 text-xs mt-1.5 font-prompt text-center">
                    ระบบวิเคราะห์ ดักจับ และควบคุมภัยคุกคามมาตรฐานวิศวกรรมไซเบอร์
                  </p>
                </div>
              </div>
            </div>
          </div>  
        </div>
      </section>

      {/* Live Alert Ticker Tape */}
      <section className="bg-gradient-to-r from-dark-900 via-dark-800 to-dark-900 border-y border-cyber-cyan/25 py-3.5 shadow-inner relative overflow-hidden">
        <div className="container mx-auto px-4 flex items-center z-10 relative">
          <div className="flex items-center gap-2 bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1 rounded text-[11px] font-bold uppercase tracking-wider shrink-0 mr-4 shadow-sm">
            <Activity className="w-3.5 h-3.5 animate-pulse text-red-400" /> 
            LIVE ALERT BULLETINS
          </div>
          <div className="ticker-wrap w-full text-xs text-gray-200">
            <div className="ticker-content flex gap-16 font-prompt">
              <span>⚠️ [แจ้งเตือน] พบการระบาดของกลุ่มมัลแวร์เรียกค่าไถ่สกุลใหม่ มุ่งเป้าล็อกไฟล์ระบบจัดการฐานข้อมูลอุตสาหกรรมในแถบภูมิภาคตะวันออก</span>
              <span>⚠️ [เฝ้าระวัง] แคมเปญฟิชชิ่งสวมรอยสถาบันการเงินส่ง SMS ปลอมขอรหัสผ่านด่วนเพื่อตรวจสอบข้อมูลภาษีและบัตรเครดิต</span>
              <span>⚠️ [ความรู้] แนะนำให้ผู้ดูแลระบบไอทีทุกระดับ ปิดพอร์ต 3389 (RDP) และเปิดใช้การยืนยันตัวตนสองขั้นตอน (MFA) ทุกบัญชีบริการ</span>
              <span>⚠️ [แจ้งเตือน] พบมัลแวร์สายพันธุ์ดักแป้นพิมพ์แอบแฝงตัวมากับโปรแกรมแปลงไฟล์ PDF ยอดนิยม แนะนำให้หลีกเลี่ยงเวอร์ชันแคร็ก</span>
              <span>⚠️ [แจ้งเตือน] พบการระบาดของกลุ่มมัลแวร์เรียกค่าไถ่สกุลใหม่ มุ่งเป้าล็อกไฟล์ระบบจัดการฐานข้อมูลอุตสาหกรรมในแถบภูมิภาคตะวันออก</span>
            </div>
          </div>
        </div>
      </section>

      {/* News, Alerts and Live Threat Map Dashboard Section */}
      <section id="news" className="py-20 bg-dark-900/40 border-b border-cyber-cyan/10">
        <div className="container mx-auto px-5 md:px-8 max-w-7xl">
          <div className="text-center mb-12 space-y-2">
            <h2 className="text-2xl md:text-3.5xl font-extrabold text-white tracking-wide font-prompt">
              ศูนย์ข้อมูลและตรวจจับภัยไซเบอร์เรียลไทม์
            </h2>
            <p className="text-sm text-gray-400 max-w-2xl mx-auto font-prompt">
              มอนิเตอร์สถานการณ์โจมตีทางเทคโนโลยี และรายงานข่าวสารคำเตือนระวังภัยระดับสากลจากผู้เชี่ยวชาญ CyberVault
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Carousel News (Left) */}
            <Carousel />

            {/* Simulated Live Threat Map Dashboard (Right) */}
            <ThreatMap />
          </div>
        </div>
      </section>

      {/* Common Threats Section */}
      <section id="threats" className="py-20">
        <div className="container mx-auto px-5 md:px-8 max-w-7xl">
          <div className="text-center mb-16 space-y-2">
            <h2 className="text-2xl md:text-3.5xl font-extrabold text-white tracking-wide font-prompt">
              6 ภัยคุกคามยอดนิยมที่เราต้องรู้ทัน
            </h2>
            <p className="text-sm text-gray-400 max-w-2xl mx-auto font-prompt">
              ศึกษาลักษณะเหลี่ยมกลลวงของแฮกเกอร์ วิธีสังเกตอาการ และมาตรการป้องกันเฉพาะทางเพื่อรักษาสิทธิ์ความปลอดภัยของคุณ
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {THREATS_DATA.map((threat) => (
              <div 
                key={threat.id}
                className="bg-glass rounded-2xl p-6 border border-white/5 card-glow transition-all duration-300 hover:-translate-y-2 hover:border-cyber-cyan/30 flex flex-col justify-between group h-full"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-cyber-cyan/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    {renderThreatIcon(threat.iconName, "w-6 h-6 text-cyber-cyan")}
                  </div>
                  <h3 className="text-lg font-bold text-white font-prompt mb-2 group-hover:text-cyber-cyan transition-colors">
                    {threat.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-prompt line-clamp-3">
                    {threat.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-md ${
                    threat.severity === "critical" 
                      ? "text-red-400 bg-red-500/10 border border-red-500/20" 
                      : threat.severity === "high"
                      ? "text-orange-400 bg-orange-500/10 border border-orange-500/20"
                      : "text-blue-400 bg-blue-500/10 border border-blue-500/20"
                  }`}>
                    {threat.severity === "critical" ? "🚨 วิกฤต" : threat.severity === "high" ? "⚠️ สูง" : "ℹ️ ปานกลาง"}
                  </span>
                  
                  <button 
                    onClick={() => setSelectedThreat(threat)}
                    className="text-xs font-bold text-cyber-cyan group-hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    ดูแนวทางป้องกัน &gt;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions / Security Best Practices & Password Strength Checker */}
      <section id="solutions" className="py-20 bg-dark-900/60 border-t border-b border-cyber-cyan/10">
        <div className="container mx-auto px-5 md:px-8 max-w-7xl">
          <div className="text-center mb-16 space-y-2">
            <h2 className="text-2xl md:text-3.5xl font-extrabold text-white tracking-wide font-prompt">
              แนวทางและเสาหลักการป้องกันภัย
            </h2>
            <p className="text-sm text-gray-400 max-w-2xl mx-auto font-prompt">
              แนวทางการรักษาความปลอดภัยที่ดีที่สุดคือการสร้างวินัยทางดิจิทัลและใช้เครื่องมือที่แข็งแกร่งในการสกรีนตนเอง
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Best Practices Cards (Left) */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
              <div className="bg-glass-dark p-5 rounded-2xl border border-white/5 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-cyber-cyan/10 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-cyber-cyan" />
                </div>
                <h4 className="text-base font-bold text-white font-prompt">ยืนยันตัวตนสองขั้นตอน (MFA)</h4>
                <p className="text-xs text-gray-400 leading-relaxed font-prompt">
                  เปิดระบบยืนยันตัวตนผ่านแอปพลิเคชัน Authenticator หรือ OTP ทุกบัญชีโซเชียลมีเดียและธนาคาร ป้องกันแฮกเกอร์สวมรอยแม้รู้รหัสผ่านของคุณ
                </p>
              </div>

              <div className="bg-glass-dark p-5 rounded-2xl border border-white/5 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-cyber-blue/10 flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-cyber-blue" />
                </div>
                <h4 className="text-base font-bold text-white font-prompt">อัปเดตระบบและเบราว์เซอร์</h4>
                <p className="text-xs text-gray-400 leading-relaxed font-prompt">
                  อัปเดตความปลอดภัยระบบปฏิบัติการและเว็บเบราว์เซอร์อย่างเร่งด่วนเมื่อมีแพทช์แจ้งเตือน เพื่ออุดรูรั่วช่องโหว่ Zero-Day ที่แฮกเกอร์ลอบโจมตี
                </p>
              </div>

              <div className="bg-glass-dark p-5 rounded-2xl border border-white/5 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                  <Ban className="w-5 h-5 text-purple-400" />
                </div>
                <h4 className="text-base font-bold text-white font-prompt">คัดกรองลิงก์และอีเมลแปลกปลอม</h4>
                <p className="text-xs text-gray-400 leading-relaxed font-prompt">
                  หลีกเลี่ยงการคลิกลิงก์แนบจากที่อยู่อีเมลที่ไม่เป็นทางการ หรือ SMS โปรโมชั่นรางวัลแจกฟรีที่ไม่สมเหตุสมผล ตรวจสอบผู้ส่งอย่างลึกซึ้งเสมอ
                </p>
              </div>

              <div className="bg-glass-dark p-5 rounded-2xl border border-white/5 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                  <Network className="w-5 h-5 text-amber-400" />
                </div>
                <h4 className="text-base font-bold text-white font-prompt">สำรองข้อมูลแบบเย็น (Cold Backup)</h4>
                <p className="text-xs text-gray-400 leading-relaxed font-prompt">
                  ทำการ Backup ข้อมูลสำคัญลงใน External Hard Drive และถอดอุปกรณ์เก็บไว้ในตู้เซฟออฟไลน์เป็นประจำ มั่นใจได้ว่าข้อมูลจะไม่โดน Ransomware ล็อกพ่วงไปด้วย
                </p>
              </div>
            </div>

            {/* Interactive Password Tester (Right) */}
            <div className="lg:col-span-5">
              <PasswordTester />
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Cybersecurity Report & Live Bulletin Board Registry Section */}
      <section id="report" className="py-20">
        <div className="container mx-auto px-5 md:px-8 max-w-7xl">
          <div className="text-center mb-16 space-y-2">
            <h2 className="text-2xl md:text-3.5xl font-extrabold text-white tracking-wide font-prompt">
              แจ้งพิกัดภัยคุกคาม และศูนย์รับเรื่องออนไลน์
            </h2>
            <p className="text-sm text-gray-400 max-w-2xl mx-auto font-prompt">
              ร่วมรายงานเหตุการณ์ฟิชชิ่ง เบอร์โทรแก๊งคอลเซ็นเตอร์ หรือช่องโหว่ทางไซเบอร์ที่ตรวจพบ เพื่อบันทึกลงฐานข้อมูลและป้องกันผู้เสียหายรายอื่น
            </p>
          </div>

          {/* Core Report System (Interactive multi-step wizard + searchable feed list) */}
          <ReportSystem />
        </div>
      </section>

      {/* Immersive Footer */}
      <footer className="bg-dark-950 border-t border-cyber-cyan/15 pt-16 pb-8 text-xs font-prompt">
        <div className="container mx-auto px-5 md:px-8 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
            
            {/* Branding (4 cols) */}
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyber-cyan to-cyber-blue flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-white font-prompt">CyberVault</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                ศูนย์สนับสนุนและปกป้องวิศวกรรมความมั่นคงปลอดภัยทางไซเบอร์ มุ่งเน้นการแจ้งเตือน ให้ความรู้ และสร้างภูมิต้านทานทางดิจิทัลให้แก่สังคมไทย ตลอด 24 ชั่วโมง
              </p>
              <div className="flex items-center gap-2 text-cyber-cyan font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                <span>ระบบรักษาความปลอดภัย SOC สดพร้อมใช้งาน</span>
              </div>
            </div>

            {/* Quick Links (3 cols) */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">เมนูเข้าใช้งาน</h4>
              <ul className="space-y-2 text-gray-400 font-medium">
                <li><a href="#home" className="hover:text-cyber-cyan transition-colors">หน้าหลักของระบบ</a></li>
                <li><a href="#news" className="hover:text-cyber-cyan transition-colors">ศูนย์วิเคราะห์ข่าวสารภัยคุกคาม</a></li>
                <li><a href="#threats" className="hover:text-cyber-cyan transition-colors">ทำความรู้จักรูปแบบภัยคุกคาม</a></li>
                <li><a href="#solutions" className="hover:text-cyber-cyan transition-colors">เสาหลักการป้องกัน / ตรวจสอบรหัส</a></li>
                <li><a href="#report" className="hover:text-cyber-cyan transition-colors">รายงานพิกัดและประวัติผู้แจ้งด่วน</a></li>
              </ul>
            </div>

            {/* Contact Details (5 cols) */}
            <div className="md:col-span-5 space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">ติดต่อสายด่วนและสำนักงาน</h4>
              <div className="space-y-2.5 text-gray-400">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-cyber-cyan shrink-0" />
                  <span>สายด่วนภัยการเงินไซเบอร์: <strong className="text-white">1441</strong> หรือ <strong className="text-white">1212</strong> (โทรฟรี 24 ชม.)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-cyber-cyan shrink-0" />
                  <span>ฝ่ายวิเคราะห์เทคนิคคอล: contact@cybervault-soc.go.th</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-cyber-cyan shrink-0" />
                  <span>ศูนย์เทคโนโลยีสารสนเทศเพื่อความปลอดภัย อาคารดิจิทัลพาร์ค กรุงเทพมหานคร</span>
                </div>
              </div>
              <div className="pt-2">
                <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-1.5">ได้รับการสนับสนุนโดย</span>
                <span className="bg-white/5 px-3 py-1.5 rounded text-[10px] border border-white/5 text-gray-400 font-semibold inline-block">
                  THAILAND SECURE DIGITAL TRUST
                </span>
              </div>
            </div>

          </div>

          {/* Copyright Bar */}
          <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-500 text-[11px]">
            <p>© 2026 CyberVault Thailand Cybersecurity Center. สงวนลิขสิทธิ์ทั้งหมดตามพระราชบัญญัติความมั่นคงปลอดภัยไซเบอร์ พ.ศ. 2562</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-cyber-cyan transition-colors">นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA)</a>
              <span className="text-gray-700">|</span>
              <span className="text-cyber-cyan font-mono font-bold uppercase tracking-wider">ISO 27001 Certified</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Embedded Threat Modal details overlay */}
      <ThreatModal threat={selectedThreat} onClose={() => setSelectedThreat(null)} />

      {/* Quick Emergency Emergency Report Modal */}
      {quickReportOpen && (
        <div className="fixed inset-0 bg-dark-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-dark-900 border-2 border-red-500/40 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl shadow-red-500/15">
            {/* Header */}
            <div className="bg-red-500/10 px-6 py-4 border-b border-red-500/20 flex items-center justify-between">
              <div className="flex items-center gap-2 text-red-400 font-bold font-prompt">
                <AlertOctagon className="w-5 h-5 animate-bounce" />
                <span>แจ้งภัยด่วนยามวิกฤต (Emergency)</span>
              </div>
              <button
                onClick={() => setQuickReportOpen(false)}
                className="text-gray-400 hover:text-white font-bold text-lg cursor-pointer"
              >
                ×
              </button>
            </div>

            {/* Quick Form */}
            <div className="p-6 space-y-4">
              <p className="text-xs text-gray-400 leading-relaxed font-prompt">
                ช่องทางแจ้งเรื่องแบบรวบรัดที่สุด ข้อมูลนี้จะขึ้นสัญญาณแจ้งเตือนสีแดงในกระดานสถิติมอนิเตอร์หลักของระบบใน 2 วินาทีเพื่อให้ทีมวิเคราะห์เร่งเฝ้าระวังภัย
              </p>

              {quickSuccess ? (
                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 text-emerald-400 text-xs leading-relaxed text-center py-8">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3 animate-pulse" />
                  <p className="font-bold mb-1 text-sm font-prompt">ส่งสัญญาณด่วนเสร็จสิ้น!</p>
                  <p className="text-[11px]">ข้อมูลกำลังถูกกระจายเฝ้าระวังบนบอร์ดเรียลไทม์...</p>
                </div>
              ) : (
                <form onSubmit={handleQuickReportSubmit} className="space-y-4 font-prompt">
                  <div className="space-y-1">
                    <label className="text-xs text-gray-300 font-medium">ประเภทเหตุการณ์:</label>
                    <select
                      value={quickType}
                      onChange={(e) => setQuickType(e.target.value)}
                      className="w-full bg-dark-950/80 border border-red-500/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                    >
                      <option value="ฟิชชิ่ง (SMS/อีเมลปลอม)">ฟิชชิ่ง (SMS/อีเมลปลอม)</option>
                      <option value="แก๊งคอลเซ็นเตอร์หลอกลวง">แก๊งคอลเซ็นเตอร์หลอกลวง</option>
                      <option value="เซิร์ฟเวอร์โดนแฮก/เรียกค่าไถ่">เซิร์ฟเวอร์โดนแฮก/เรียกค่าไถ่</option>
                      <option value="เว็บไซต์ปลอม/แอปพลิเคชันดูดเงิน">เว็บไซต์ปลอม/แอปพลิเคชันดูดเงิน</option>
                      <option value="อื่นๆ (พิกัดฉุกเฉิน)">อื่นๆ (พิกัดฉุกเฉิน)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-gray-300 font-medium">รายละเอียดภัยเร่งด่วน:</label>
                    <textarea
                      value={quickDesc}
                      onChange={(e) => setQuickDesc(e.target.value.slice(0, 200))}
                      required
                      rows={3}
                      placeholder="เช่น เบอร์โทรที่โทรเข้ามาหา, ลิงก์ฟิชชิ่งที่เพิ่งพบล่าสุด หรือแจ้งขอยกเลิกอายัด..."
                      className="w-full bg-dark-950/80 border border-red-500/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500 leading-relaxed placeholder-gray-600"
                    ></textarea>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-gray-300 font-medium">ช่องทางการติดต่อด่วน (ไม่บังคับ):</label>
                    <input
                      type="text"
                      value={quickContact}
                      onChange={(e) => setQuickContact(e.target.value)}
                      placeholder="เบอร์โทรศัพท์ของท่านเพื่อให้เจ้าหน้าที่โทรกลับ"
                      className="w-full bg-dark-950/80 border border-red-500/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <div className="flex gap-3 justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setQuickReportOpen(false)}
                      className="px-4 py-2 text-xs bg-white/5 hover:bg-white/10 rounded-lg text-white font-medium border border-white/5 cursor-pointer"
                    >
                      ยกเลิก
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 text-xs bg-red-500 hover:bg-red-600 rounded-lg text-white font-bold cursor-pointer transition-colors shadow-lg shadow-red-500/20"
                    >
                      🚀 ยิงสัญญาณด่วน
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

