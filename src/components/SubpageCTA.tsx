import { CalendarDays } from 'lucide-react';
import { motion } from 'motion/react';

interface SubpageCTAProps {
  onOpenInquiry: () => void;
}

export default function SubpageCTA({ onOpenInquiry }: SubpageCTAProps) {
  return (
    <div className="bg-surface-container-low py-16 md:py-20 border-t border-b border-outline-variant/50 relative overflow-hidden">
      {/* Soft warm blurry ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
            오직 당신만을 위한 프라이빗 바른 몸 맞춤 케어
          </h3>
          <p className="font-sans text-sm md:text-base text-secondary max-w-xl mx-auto mb-8 leading-relaxed">
            리브온 필라테스는 100% 예약제 및 사전 신체 분석을 통해 첫 걸음부터 안전하고 세밀한 교정 커리큘럼을 약속합니다.
          </p>
          <button
            onClick={() => onOpenInquiry()}
            className="inline-flex bg-primary text-on-primary px-8 py-4 rounded-full font-bold shadow-lg hover:bg-primary/95 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all items-center gap-2 cursor-pointer"
          >
            <CalendarDays className="w-5 h-5" />
            1:1 맞춤형 첫 체험 수업 신청
          </button>
        </motion.div>
      </div>
    </div>
  );
}
