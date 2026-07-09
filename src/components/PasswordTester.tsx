import { useState } from "react";
import { ShieldCheck, ShieldAlert, KeyRound, Eye, EyeOff } from "lucide-react";

export function PasswordTester() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Strength rules
  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  const passedRulesCount = [
    hasMinLength,
    hasUppercase,
    hasLowercase,
    hasNumber,
    hasSpecial,
  ].filter(Boolean).length;

  let strengthLabel = "ว่างเปล่า";
  let strengthColor = "bg-gray-600";
  let strengthGlow = "shadow-none";
  let textColor = "text-gray-400";
  let crackTime = "N/A";

  if (password.length > 0) {
    if (passedRulesCount <= 1) {
      strengthLabel = "เสี่ยงสูงมาก (Weakest)";
      strengthColor = "bg-red-500";
      strengthGlow = "shadow-red-500/50 shadow-md";
      textColor = "text-red-400";
      crackTime = "เจาะได้ทันที (Instantly)";
    } else if (passedRulesCount === 2) {
      strengthLabel = "อ่อนแอ (Weak)";
      strengthColor = "bg-orange-500";
      strengthGlow = "shadow-orange-500/50 shadow-md";
      textColor = "text-orange-400";
      crackTime = "ไม่เกิน 5 วินาที";
    } else if (passedRulesCount === 3) {
      strengthLabel = "ปานกลาง (Medium)";
      strengthColor = "bg-yellow-500";
      strengthGlow = "shadow-yellow-500/50 shadow-md";
      textColor = "text-yellow-400";
      crackTime = "ไม่เกิน 2 ชั่วโมง";
    } else if (passedRulesCount === 4) {
      strengthLabel = "ปลอดภัย (Strong)";
      strengthColor = "bg-green-500";
      strengthGlow = "shadow-green-500/50 shadow-md";
      textColor = "text-green-400";
      crackTime = "ประมาณ 5 ปี";
    } else {
      strengthLabel = "ปลอดภัยสูงสุด (Ultra Secure)";
      strengthColor = "bg-cyber-cyan";
      strengthGlow = "shadow-cyber-cyan/50 shadow-md";
      textColor = "text-cyber-cyan";
      crackTime = "ประมาณ 12,000 ปี ขึ้นไป";
    }
  }

  return (
    <div className="bg-glass rounded-2xl p-6 border border-white/5 card-glow relative overflow-hidden h-full flex flex-col justify-between">
      <div className="absolute top-0 right-0 w-24 h-24 bg-cyber-cyan/5 rounded-full blur-2xl pointer-events-none"></div>
      
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-cyber-cyan/10 flex items-center justify-center">
            <KeyRound className="w-5 h-5 text-cyber-cyan" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">ทดสอบความปลอดภัยของรหัสผ่าน</h3>
            <p className="text-xs text-gray-400">ตรวจสอบความแข็งแกร่งก่อนนำไปใช้งานจริง</p>
          </div>
        </div>

        <div className="relative mb-5">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="พิมพ์รหัสผ่านที่ต้องการทดสอบ..."
            className="w-full bg-dark-950/80 border border-cyber-cyan/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyber-cyan transition-colors text-white placeholder-gray-500 pr-12 font-mono"
            maxLength={40}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyber-cyan transition-colors"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>

        {/* Strength Meter */}
        {password.length > 0 && (
          <div className="mb-6 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400">ระดับความแข็งแกร่ง:</span>
              <span className={`font-bold uppercase ${textColor}`}>{strengthLabel}</span>
            </div>
            
            <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full ${strengthColor} ${strengthGlow} transition-all duration-500`}
                style={{ width: `${(passedRulesCount / 5) * 100}%` }}
              ></div>
            </div>

            <div className="bg-dark-950/40 rounded-lg p-3 border border-white/5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-ping"></span>
                  เวลาจำลองในการแฮกแบบ Brute Force:
                </span>
                <span className={`text-xs font-semibold ${textColor}`}>{crackTime}</span>
              </div>
            </div>
          </div>
        )}

        {/* Rules Checklist */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5 text-xs text-gray-300">
            <div className={`w-4 h-4 rounded-full flex items-center justify-center ${hasMinLength ? "bg-green-500/20 text-green-400" : "bg-white/5 text-gray-500"}`}>
              ✓
            </div>
            <span>ความยาวอย่างน้อย 8 ตัวอักษร</span>
          </div>

          <div className="flex items-center gap-2.5 text-xs text-gray-300">
            <div className={`w-4 h-4 rounded-full flex items-center justify-center ${hasUppercase ? "bg-green-500/20 text-green-400" : "bg-white/5 text-gray-500"}`}>
              ✓
            </div>
            <span>มีตัวอักษรพิมพ์ใหญ่ (A-Z)</span>
          </div>

          <div className="flex items-center gap-2.5 text-xs text-gray-300">
            <div className={`w-4 h-4 rounded-full flex items-center justify-center ${hasLowercase ? "bg-green-500/20 text-green-400" : "bg-white/5 text-gray-500"}`}>
              ✓
            </div>
            <span>มีตัวอักษรพิมพ์เล็ก (a-z)</span>
          </div>

          <div className="flex items-center gap-2.5 text-xs text-gray-300">
            <div className={`w-4 h-4 rounded-full flex items-center justify-center ${hasNumber ? "bg-green-500/20 text-green-400" : "bg-white/5 text-gray-500"}`}>
              ✓
            </div>
            <span>มีตัวเลข (0-9)</span>
          </div>

          <div className="flex items-center gap-2.5 text-xs text-gray-300">
            <div className={`w-4 h-4 rounded-full flex items-center justify-center ${hasSpecial ? "bg-green-500/20 text-green-400" : "bg-white/5 text-gray-500"}`}>
              ✓
            </div>
            <span>มีอักขระพิเศษ (เช่น @, #, $, %, !, ^)</span>
          </div>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-white/5 text-[11px] text-gray-400 leading-relaxed flex items-start gap-2">
        {passedRulesCount >= 4 ? (
          <>
            <ShieldCheck className="w-4 h-4 text-green-400 shrink-0" />
            <span>เยี่ยมมาก! รหัสผ่านนี้ปลอดภัยสูง แนะนำให้ใช้รหัสผ่านที่แตกต่างกันสำหรับแต่ละบัญชีบริการ</span>
          </>
        ) : (
          <>
            <ShieldAlert className="w-4 h-4 text-orange-400 shrink-0" />
            <span>คำแนะนำ: แนะนำให้ใส่ตัวเลขและสัญลักษณ์พิเศษเพิ่มเติม และหลีกเลี่ยงการใช้วันเกิดหรือเบอร์โทรศัพท์</span>
          </>
        )}
      </div>
    </div>
  );
}
