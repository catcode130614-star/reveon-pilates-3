import { MessageCircle, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onOpenInquiry: () => void;
  onOpenChat: () => void;
}

export default function Hero({ onOpenInquiry, onOpenChat }: HeroProps) {
  return (
    <section
      id="home"
      className="relative h-[920px] md:h-screen w-full flex items-center overflow-hidden bg-surface"
    >
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.08, filter: 'brightness(0.9) contrast(1.02)' }}
          animate={{ scale: 1, filter: 'brightness(0.95) contrast(1.02)' }}
          transition={{ duration: 3, ease: 'easeOut' }}
          className="w-full h-full object-cover object-center"
          src="https://postfiles.pstatic.net/MjAyNjA3MDlfMTc4/MDAxNzgzNTgyMzA1ODg0.a5Bm734_Of8vDisw7SP7cPab5f6I0tP0lTK3hKN8e9Ig.6-aOuj2GP-z6oke-JIcV6UHooqX0FLyUDpCoUuWN_2wg.PNG/ChatGPT_Image_2026%EB%85%84_7%EC%9B%94_9%EC%9D%BC_%EC%98%A4%ED%9B%84_04_31_02.png?type=w3840"
          alt="Hero Background"
          referrerPolicy="no-referrer"
        />
        {/* Soft elegant vignette overlay gradient: Left is rich and dark, fading completely to transparent on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/50 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-16">
        <div className="max-w-2xl text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 text-primary px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider font-accent"
          >
            <Sparkles className="w-3.5 h-3.5" />
            PREMIUM ORGANIC PILATES STUDIO
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-display text-[44px] sm:text-5xl md:text-6xl font-bold text-primary leading-[1.15] tracking-tight"
          >
            오늘의 움직임이
            <br />
            <span className="text-tertiary">
              더 건강한 내일
            </span>
            을 만듭니다
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="font-sans text-base sm:text-lg md:text-xl text-on-surface-variant max-w-lg leading-relaxed"
          >
            리브온 필라테스에서 전문적인 기구 필라테스와 함께 건강하고 아름다운 몸의 변화를 시작하세요.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <button
              onClick={onOpenInquiry}
              className="bg-tertiary text-on-tertiary px-8 py-4 rounded-full font-bold font-accent shadow-lg shadow-tertiary-container/20 hover:shadow-xl hover:shadow-tertiary-container/30 hover:-translate-y-1 transition-all active:translate-y-0 active:scale-95 text-center cursor-pointer text-base"
            >
              체험 상담 신청
            </button>
            <button
              onClick={onOpenChat}
              className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold font-accent shadow-lg shadow-primary-container/20 hover:shadow-xl hover:shadow-primary-container/30 hover:-translate-y-1 transition-all active:translate-y-0 active:scale-95 flex items-center justify-center gap-2 cursor-pointer text-base"
            >
              <MessageCircle className="w-5 h-5 fill-current text-on-primary" />
              카카오톡 문의
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bounce indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-primary opacity-80 select-none">
        <span className="text-xs font-accent font-bold tracking-widest uppercase">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-6 h-10 border-2 border-primary rounded-full flex justify-center p-1 cursor-pointer"
          onClick={() => {
            document.getElementById('studio-intro')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
