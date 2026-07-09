import React, { useState } from 'react';
import { Columns, Sparkles, MoveHorizontal, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [activeCase, setActiveCase] = useState<'case-1' | 'case-2'>('case-1');

  const cases = {
    'case-1': {
      title: '체형 교정 및 거북목 개선 케이스',
      quote: '"만성 어깨 통증이 완전히 사라지고 옷태가 아예 달라졌어요."',
      author: '회원 이OO님 (30회 세션 진행)',
      before: 'https://postfiles.pstatic.net/MjAyNjA2MjRfMzkg/MDAxNzgyMjk3NTI3ODk5.r3IAQ3ueqTpfAF9GNEHbrxbjqCmIjRK-0Q26tSrwzIQg.pUhGGq4MESAx1BJKcbrNAFM21oTqhzeHFMHjgAO80W8g.PNG/ChatGPT_Image_2026%EB%85%84_6%EC%9B%94_24%EC%9D%BC_%EC%98%A4%ED%9B%84_07_38_36_(2).png?type=w966',
      after: 'https://postfiles.pstatic.net/MjAyNjA2MjRfNzIg/MDAxNzgyMjk3NTI3OTAx.6gISP79CcNxT9QFcxsDgl51CfAnFZqzvEqF0KrTvwzAg.uDLt9i9ta7LVWpU34GONfUUw8yYXnN0LKwl_qAFFvfEg.PNG/ChatGPT_Image_2026%EB%85%84_6%EC%9B%94_24%EC%9D%BC_%EC%98%A4%ED%9B%84_07_38_36_(1).png?type=w966',
      beforeLabel: 'Before (정밀 진단 당시)',
      afterLabel: 'After (30회 진행 후)',
    },
    'case-2': {
      title: '다이어트 및 코어 라인업 케이스',
      quote: '"단순 체중 감량보다도 몸 전체의 선이 깊고 탄탄하게 정리된 게 최고로 만족스러워요."',
      author: '회원 최OO님 (3개월 코스 진행)',
      before: 'https://postfiles.pstatic.net/MjAyNjA2MjRfNTEg/MDAxNzgyMjk3NTAzODcz.kF02ARQfalfASCJs45gYjY1gIXIBfykCNLKyxM-f6kkg.REhc-ameiqgnUT-gFtSWMj0RDdpGFJtlZu9PErCe5aAg.PNG/ChatGPT_Image_2026%EB%85%84_6%EC%9B%94_24%EC%9D%BC_%EC%98%A4%ED%9B%84_07_36_20_(1).png?type=w966',
      after: 'https://postfiles.pstatic.net/MjAyNjA2MjRfMjA0/MDAxNzgyMjk3NTAzODUz.1V-6ekA_DhyiQGIzoGIo1WOxB5ulpcYw0TBycslb888g.vB6_qlr0o0TuyO5puLMpqG9K7D0qktFNB5H26Pi7X2og.PNG/ChatGPT_Image_2026%EB%85%84_6%EC%9B%94_24%EC%9D%BC_%EC%98%A4%ED%9B%84_07_36_21_(2).png?type=w966',
      beforeLabel: 'Before (체지방 분석 단계)',
      afterLabel: 'After (3개월 근력 강화 후)',
    }
  };

  const currentCase = cases[activeCase];

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1 || isDragging) {
      handleMove(e.clientX);
    }
  };

  const handleMove = (clientX: number) => {
    const container = document.getElementById('before-after-container');
    if (container) {
      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    }
  };

  return (
    <section id="transformation" className="py-24 bg-surface-container overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="text-primary font-accent text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            ACTUAL TRANSFORMATION
          </div>
          <h2 className="font-display text-3xl md:text-4.5xl font-bold text-primary">
            변화 후기
          </h2>
          <p className="text-secondary text-base">
            리브온에서 오직 개인 맞춤형으로 완성해 낸 감동적인 실제 변화 스토리
          </p>

          {/* Tab Button Group */}
          <div className="flex justify-center gap-2 bg-surface p-1 rounded-full border border-outline-variant/60 max-w-md mx-auto mt-6">
            <button
              onClick={() => {
                setActiveCase('case-1');
                setSliderPosition(50);
              }}
              className={`flex-1 py-2 px-4 rounded-full text-xs font-bold font-accent transition-all cursor-pointer ${
                activeCase === 'case-1'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              체형 및 거북목 개선
            </button>
            <button
              onClick={() => {
                setActiveCase('case-2');
                setSliderPosition(50);
              }}
              className={`flex-1 py-2 px-4 rounded-full text-xs font-bold font-accent transition-all cursor-pointer ${
                activeCase === 'case-2'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              다이어트 & 코어강화
            </button>
          </div>
        </div>

        {/* Dynamic Interactive Slider Frame */}
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center mb-4">
            <span className="inline-flex items-center gap-1.5 text-xs text-secondary font-accent font-semibold bg-surface px-4 py-2 rounded-full border border-outline-variant/50 select-none">
              <MoveHorizontal className="w-4 h-4 text-primary animate-pulse" />
              <span>중앙의 흰 핸들을 좌우로 드래그(슬라이드)하여 전후를 정밀 비교하세요.</span>
            </span>
          </div>

          <div
            id="before-after-container"
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            className="relative w-full h-[400px] sm:h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-outline select-none cursor-ew-resize touch-none"
          >
            {/* AFTER Image (Base, shown on the right) */}
            <img
              src={currentCase.after}
              alt="After"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm">
              {currentCase.beforeLabel}
            </div>

            {/* BEFORE Image (Overlay container resized via clipPath, shown on the left) */}
            <div
              className="absolute inset-0 w-full h-full object-cover overflow-hidden pointer-events-none"
              style={{
                clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
              }}
            >
              <img
                src={currentCase.before}
                alt="Before"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* AFTER label stays anchored to top right */}
            <div className="absolute top-4 right-4 bg-primary/95 backdrop-blur-sm text-white px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm">
              {currentCase.afterLabel}
            </div>

            {/* Drag Handle Bar and Knob */}
            <div
              className="absolute inset-y-0 w-1 bg-white cursor-ew-resize pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full shadow-2xl flex items-center justify-center border border-primary/20 pointer-events-none">
                <Columns className="w-5 h-5 text-primary" />
              </div>
            </div>
          </div>

          {/* Bottom Review Statement */}
          <motion.div
            key={activeCase}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/60 text-center space-y-3 shadow-md relative"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary/10 border border-primary/20 px-4 py-1 rounded-full text-[10px] font-accent font-bold text-primary tracking-wider uppercase">
              CLIENT TESTIMONIAL
            </div>
            <h4 className="font-display text-lg font-bold text-primary pt-2">
              {currentCase.title}
            </h4>
            <p className="font-sans text-base sm:text-lg text-on-surface font-semibold italic max-w-3xl mx-auto leading-relaxed">
              {currentCase.quote}
            </p>
            <p className="text-xs text-secondary font-accent font-bold">
              {currentCase.author}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
