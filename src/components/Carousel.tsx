import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { NewsSlide } from "../types";

const CAROUSEL_SLIDES: NewsSlide[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    tag: "สถานการณ์ล่าสุด",
    tagColor: "bg-blue-600/80 border-blue-400/30",
    title: "ตรวจพบการโจมตีหน่วยงานบริการข้อมูลสาธารณะในภูมิภาค",
    description: "ทีมวิเคราะห์ความปลอดภัยรายงานความพยายามเข้าถึงข้อมูลโดยไม่ได้รับอนุญาตในลักษณะมีเป้าหมาย (Targeted Attack) ด้วยสปายแวร์รูปแบบพิเศษ",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    tag: "การเฝ้าระวัง",
    tagColor: "bg-cyan-600/80 border-cyan-400/30",
    title: "ยกระดับการตรวจจับภัยคุกคามตลอด 24 ชั่วโมง",
    description: "เพิ่มกำลังการเฝ้าระวังความมั่นคงในส่วนของ Gateway และ Cloud Infrastructure เพื่อรองรับสภาวะเสี่ยงภัยหนาแน่นในช่วงไตรมาสนี้",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=1200&q=80",
    tag: "แจ้งเตือนภัย",
    tagColor: "bg-slate-700/80 border-slate-500/30",
    title: "ระวังการสวมรอยขโมยข้อมูลอัตลักษณ์ (Identity Theft)",
    description: "หลีกเลี่ยงการให้ข้อมูลบัตรประชาชนและรหัสผ่านส่วนตัวแก่ผู้ติดต่อลึกลับทางแอปพลิเคชันหรือแพลตฟอร์มโซเชียลมีเดีย",
  }
];

export function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto scroll
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? CAROUSEL_SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
  };

  return (
    <div className="lg:col-span-7 bg-glass rounded-2xl p-4 card-glow border border-white/5 h-full flex flex-col justify-between">
      <div className="relative overflow-hidden rounded-xl aspect-[16/10] bg-dark-950 flex-grow">
        {CAROUSEL_SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 flex flex-col justify-end ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Image with referrer policy for safety */}
              <img
                src={slide.image}
                alt={slide.title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/40 to-transparent"></div>
              
              <div className="relative p-6 md:p-8 z-10">
                <span className={`text-white text-xs px-2.5 py-1 rounded mb-3 inline-block border ${slide.tagColor}`}>
                  {slide.tag}
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2 font-prompt leading-snug">
                  {slide.title}
                </h3>
                <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-prompt max-w-xl">
                  {slide.description}
                </p>
              </div>
            </div>
          );
        })}

        {/* Carousel Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-dark-950/60 border border-white/10 flex items-center justify-center text-white hover:bg-cyber-cyan hover:text-dark-950 transition-all duration-300 z-20 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-dark-950/60 border border-white/10 flex items-center justify-center text-white hover:bg-cyber-cyan hover:text-dark-950 transition-all duration-300 z-20 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Indicators */}
        <div className="absolute top-4 right-4 flex gap-1.5 z-20">
          {CAROUSEL_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentSlide ? "bg-cyber-cyan w-4 shadow-[0_0_5px_#00E5FF]" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
