import { useState } from 'react';
import { User, Users, UsersRound, Check, Calculator, Sparkles, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { PROGRAMS } from '../data';
import { Program } from '../types';

interface ProgramsProps {
  onSelectProgram: (programId: string, customText?: string) => void;
}

export default function Programs({ onSelectProgram }: ProgramsProps) {
  const [selectedCalcProgram, setSelectedCalcProgram] = useState<string>('program-1');
  const [sessionCount, setSessionCount] = useState<number>(20);
  const [isNewClient, setIsNewClient] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>('all');

  const currentProgram = PROGRAMS.find((p) => p.id === selectedCalcProgram) || PROGRAMS[0];

  // Pricing calculations
  const basePricePerSession = currentProgram.pricePerSession;
  const rawTotal = basePricePerSession * sessionCount;

  // Session count discounts
  let volumeDiscountRate = 0;
  if (sessionCount >= 50) volumeDiscountRate = 0.15;
  else if (sessionCount >= 30) volumeDiscountRate = 0.10;
  else if (sessionCount >= 20) volumeDiscountRate = 0.05;

  const volumeDiscountAmount = Math.round(rawTotal * volumeDiscountRate);
  const afterVolumeDiscount = rawTotal - volumeDiscountAmount;

  // Additional new client discount (cumulative or applied to remainder)
  const newClientDiscountRate = isNewClient ? 0.10 : 0;
  const newClientDiscountAmount = Math.round(afterVolumeDiscount * newClientDiscountRate);

  const finalTotal = afterVolumeDiscount - newClientDiscountAmount;
  const totalDiscount = rawTotal - finalTotal;
  const finalPricePerSession = Math.round(finalTotal / sessionCount);

  // Filter programs based on tabs
  const filteredPrograms = PROGRAMS.filter((p) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'private') return p.id !== 'program-3';
    if (activeTab === 'group') return p.id === 'program-3';
    return true;
  });

  const getProgramIcon = (iconName: string) => {
    switch (iconName) {
      case 'person':
        return <User className="w-6 h-6 text-primary" />;
      case 'group':
        return <Users className="w-6 h-6 text-secondary" />;
      case 'groups':
        return <UsersRound className="w-6 h-6 text-[#173a26]" />;
      default:
        return <User className="w-6 h-6" />;
    }
  };

  const handleSelectQuote = () => {
    const customMessage = `[실시간 견적 문의] ${currentProgram.title} ${sessionCount}회 레슨 견적에 대한 상세 상담을 신청합니다. (최종 혜택가: ${finalTotal.toLocaleString()}원)`;
    onSelectProgram(selectedCalcProgram, customMessage);
  };

  return (
    <section id="programs" className="py-24 bg-surface relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-fixed-dim/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-accent text-xs font-bold tracking-widest uppercase mb-3 flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            REPRESENTATIVE PROGRAM
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4.5xl font-bold text-primary mb-4"
          >
            프로그램
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-secondary text-base"
          >
            체계적인 해부학적 커리큘럼으로 제안하는 리브온의 대표 레슨 프로그램
          </motion.p>

          {/* Tab Filter Button Group */}
          <div className="flex justify-center mt-8 gap-2 bg-surface-container p-1 rounded-full border border-outline-variant/60 max-w-md mx-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`flex-1 py-2 px-4 rounded-full text-xs font-bold font-accent transition-all ${
                activeTab === 'all'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              전체 보기
            </button>
            <button
              onClick={() => setActiveTab('private')}
              className={`flex-1 py-2 px-4 rounded-full text-xs font-bold font-accent transition-all ${
                activeTab === 'private'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              개인 & 듀엣
            </button>
            <button
              onClick={() => setActiveTab('group')}
              className={`flex-1 py-2 px-4 rounded-full text-xs font-bold font-accent transition-all ${
                activeTab === 'group'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              소그룹 레슨
            </button>
          </div>
        </div>

        {/* 3 Columns Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {PROGRAMS.map((prog, idx) => {
            const isVisible = filteredPrograms.some((p) => p.id === prog.id);
            return (
              <motion.div
                key={prog.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: isVisible ? 1 : 0.3, y: isVisible ? 0 : 15 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`bg-surface-container-lowest p-8 rounded-2xl border ${
                  selectedCalcProgram === prog.id ? 'border-primary ring-2 ring-primary/20' : 'border-outline-variant'
                } ambient-shadow hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between relative overflow-hidden`}
              >
                {selectedCalcProgram === prog.id && (
                  <div className="absolute top-0 right-0 bg-primary text-on-primary font-accent text-[10px] font-bold tracking-widest uppercase px-4 py-1 rounded-bl-xl shadow-sm">
                    Selected
                  </div>
                )}
                <div>
                  <div className={`w-14 h-14 ${prog.bgColor} rounded-full flex items-center justify-center mb-6`}>
                    {getProgramIcon(prog.icon)}
                  </div>
                  <div className="text-xs font-accent font-bold text-secondary tracking-wider mb-1">
                    {prog.type}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-primary mb-4">{prog.title}</h3>
                  <p className="font-sans text-on-surface-variant text-sm mb-6 leading-relaxed">
                    {prog.description}
                  </p>
                  <ul className="space-y-3 text-on-surface-variant font-sans text-xs border-t border-outline-variant/60 pt-6 mb-8">
                    {prog.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-baseline">
                    <span className="text-secondary text-xs">회당 최저 혜택가</span>
                    <span className="font-display text-lg font-bold text-primary">
                      {(prog.pricePerSession * 0.75).toLocaleString()}원~
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedCalcProgram(prog.id)}
                      className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs font-accent border transition-colors ${
                        selectedCalcProgram === prog.id
                          ? 'bg-primary text-on-primary border-primary'
                          : 'border-outline text-on-surface-variant hover:bg-surface-container'
                      }`}
                    >
                      견적 계산기 연동
                    </button>
                    <button
                      onClick={() => onSelectProgram(prog.id)}
                      className="bg-[#96482d]/10 text-tertiary font-bold font-accent text-xs px-4 py-3 rounded-xl hover:bg-tertiary hover:text-on-tertiary transition-colors border border-tertiary/20"
                    >
                      상담 신청
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Consultation Fee Calculator (Aesthetic Bento Component) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-surface-container p-6 md:p-10 rounded-3xl border border-outline-variant/80 shadow-lg relative overflow-hidden"
        >
          {/* Subtle logo bg mark */}
          <div className="absolute -right-20 -bottom-20 text-on-surface/5 font-display text-[200px] select-none font-extrabold pointer-events-none">
            REVEON
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Calculator Inputs Left */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-primary font-bold font-display text-lg">
                <Calculator className="w-5 h-5 text-primary" />
                <h3>실시간 수강료 혜택 계산기</h3>
              </div>
              <p className="text-secondary text-xs font-sans leading-relaxed">
                희망하는 클래스 형태와 레슨 횟수를 조절하여 실시간 할인 혜택가(최대 25% 및 신규 회원 우대 10% 추가)를 즉시 확인해 보세요.
              </p>

              {/* Step 1: Program Select button group */}
              <div className="space-y-3">
                <label className="block text-xs font-accent font-bold text-on-surface-variant uppercase tracking-wider">
                  STEP 1. 레슨 유형 선택
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {PROGRAMS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setSelectedCalcProgram(p.id)}
                      className={`py-3 px-2 rounded-xl text-xs font-bold transition-all border ${
                        selectedCalcProgram === p.id
                          ? 'bg-primary text-on-primary border-primary shadow-sm'
                          : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant/60 hover:border-outline'
                      }`}
                    >
                      {p.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Session Count Slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-baseline">
                  <label className="text-xs font-accent font-bold text-on-surface-variant uppercase tracking-wider">
                    STEP 2. 레슨 횟수 조절
                  </label>
                  <span className="font-display text-lg font-bold text-primary">
                    {sessionCount}회 레슨
                  </span>
                </div>
                <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/50 space-y-4">
                  <input
                    type="range"
                    min="10"
                    max="50"
                    step="10"
                    value={sessionCount}
                    onChange={(e) => setSessionCount(parseInt(e.target.value))}
                    className="w-full h-2 bg-outline-variant rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none"
                  />
                  <div className="flex justify-between text-[11px] font-accent text-secondary font-semibold">
                    <button onClick={() => setSessionCount(10)} className={sessionCount === 10 ? 'text-primary font-bold' : ''}>10회 (정가)</button>
                    <button onClick={() => setSessionCount(20)} className={sessionCount === 20 ? 'text-primary font-bold' : ''}>20회 (-5%)</button>
                    <button onClick={() => setSessionCount(30)} className={sessionCount === 30 ? 'text-primary font-bold' : ''}>30회 (-10%)</button>
                    <button onClick={() => setSessionCount(50)} className={sessionCount === 50 ? 'text-primary font-bold' : ''}>50회 (-15% 최저가)</button>
                  </div>
                </div>
              </div>

              {/* Step 3: Checkbox and Perks */}
              <div className="flex flex-col sm:flex-row justify-between gap-4 pt-2">
                <label className="flex items-center gap-3 bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/50 cursor-pointer flex-1 select-none hover:bg-surface-container-lowest/80 transition-colors">
                  <input
                    type="checkbox"
                    checked={isNewClient}
                    onChange={(e) => setIsNewClient(e.target.checked)}
                    className="w-4.5 h-4.5 text-primary focus:ring-primary border-outline rounded cursor-pointer"
                  />
                  <div className="text-left">
                    <span className="block text-xs font-bold text-on-surface">리브온 신규 가입 10% 추가 우대</span>
                    <span className="text-[10px] text-secondary">생애 최초 등록 시 추가 10% 중복 즉시 할인</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Quote Receipt Breakdown Right */}
            <div className="lg:col-span-5 bg-surface-container-lowest p-6 rounded-2xl border border-outline shadow-sm space-y-6">
              <div className="border-b border-outline-variant pb-4">
                <span className="text-[10px] font-accent font-bold text-secondary tracking-widest uppercase">
                  ESTIMATED QUOTE
                </span>
                <h4 className="font-display text-xl font-bold text-primary mt-1">리브온 모바일 특별 혜택가</h4>
              </div>

              <div className="space-y-3.5 text-xs font-sans">
                <div className="flex justify-between text-on-surface-variant">
                  <span>정상 수강료 ({sessionCount}회)</span>
                  <span className="line-through">{(rawTotal).toLocaleString()}원</span>
                </div>
                {volumeDiscountAmount > 0 && (
                  <div className="flex justify-between text-tertiary">
                    <span>레슨 다회 등록 할인 ({volumeDiscountRate * 100}%)</span>
                    <span>-{volumeDiscountAmount.toLocaleString()}원</span>
                  </div>
                )}
                {isNewClient && (
                  <div className="flex justify-between text-tertiary">
                    <span>신규 회원 우대 웰컴 혜택 (10%)</span>
                    <span>-{newClientDiscountAmount.toLocaleString()}원</span>
                  </div>
                )}
                <div className="border-t border-dashed border-outline-variant/80 pt-3.5 flex justify-between items-baseline">
                  <span className="font-bold text-on-surface text-sm">최종 혜택가</span>
                  <span className="font-display text-2xl font-bold text-primary">
                    {finalTotal.toLocaleString()}원
                  </span>
                </div>
                <div className="flex justify-between text-[11px] text-secondary font-medium pt-1">
                  <span>체감 회당 수강료</span>
                  <span className="font-semibold text-on-surface-variant">
                    {finalPricePerSession.toLocaleString()}원 (정가 {basePricePerSession.toLocaleString()}원)
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-outline-variant space-y-2">
                <button
                  onClick={handleSelectQuote}
                  className="w-full bg-tertiary text-on-tertiary py-3.5 rounded-xl font-bold font-accent shadow-md hover:bg-tertiary/95 active:scale-98 transition-all text-xs flex justify-center items-center gap-1.5"
                >
                  이 견적으로 상담 예약하기
                </button>
                <p className="text-[9px] text-secondary text-center leading-relaxed">
                  *상기 견적은 온라인 특별 예시 혜택이며, 개별 정밀 상담에 따라 물리치료 처방, 룸 지정 등에 의해 다소 변동될 수 있습니다.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
