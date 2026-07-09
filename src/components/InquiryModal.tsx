import React, { useState, useEffect } from 'react';
import { X, Calendar, Check, ClipboardCheck, Sparkles, Smile, ShieldAlert, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROGRAMS, INSTRUCTORS } from '../data';
import { createInquiry } from '../lib/inquiries';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMessage?: string;
  initialProgramId?: string;
}

export default function InquiryModal({ isOpen, onClose, initialMessage = '', initialProgramId = '' }: InquiryModalProps) {
  const [userName, setUserName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedProgram, setSelectedProgram] = useState('program-1');
  const [selectedInstructor, setSelectedInstructor] = useState('any');
  const [prefDate, setPrefDate] = useState('');
  const [prefTime, setPrefTime] = useState('10:00');
  const [experienceLevel, setExperienceLevel] = useState('beginner');
  const [goal, setGoal] = useState('posture');
  const [userMessage, setUserMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorText, setErrorText] = useState('');

  // Auto-fill when initial props change
  useEffect(() => {
    if (isOpen) {
      if (initialProgramId) {
        setSelectedProgram(initialProgramId);
      }
      if (initialMessage) {
        setUserMessage(initialMessage);
      } else {
        setUserMessage('');
      }
      // Reset submission
      setIsSubmitted(false);
      setErrorText('');
    }
  }, [isOpen, initialProgramId, initialMessage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim()) {
      setErrorText('성함을 입력해 주세요.');
      return;
    }
    if (!phone.trim()) {
      setErrorText('연락처를 입력해 주세요.');
      return;
    }
    if (!prefDate) {
      setErrorText('희망 날짜를 선택해 주세요.');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorText('');

      const programTitle = PROGRAMS.find((p) => p.id === selectedProgram)?.title || selectedProgram;
      const instructorName = selectedInstructor === 'any' ? '최적 강사 자동 매칭' : (INSTRUCTORS.find((i) => i.id === selectedInstructor)?.name || selectedInstructor);
      const levelText = experienceLevel === 'beginner' ? '무경험' : experienceLevel === 'intermediate' ? '1년 미만' : '1년 이상';
      const goalText = goal === 'posture' ? '체형교정' : goal === 'pain' ? '통증완화' : goal === 'diet' ? '다이어트' : goal === 'prenatal' ? '산전산후' : '기능재활';

      // 1. Submit to Formspree
      try {
        await fetch('https://formspree.io/f/xojojlnz', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            '이름 (Name)': userName.trim(),
            '연락처 (Phone)': phone.trim(),
            '프로그램 (Program)': programTitle,
            '희망강사 (Instructor)': instructorName,
            '희망일짜 (Preferred Date)': prefDate,
            '희망시간 (Preferred Time)': prefTime,
            '운동경험 (Experience Level)': levelText,
            '운동목적 (Goal)': goalText,
            '남기실 말씀 (Message)': userMessage.trim()
          })
        });
      } catch (formspreeErr) {
        console.error('Formspree submission failed:', formspreeErr);
        // We catch this so that even if Formspree fails or is blocked, we still record to Firestore
      }
      
      // 2. Submit to Firebase Firestore
      await createInquiry({
        userName: userName.trim(),
        phone: phone.trim(),
        selectedProgram,
        selectedInstructor,
        prefDate,
        prefTime,
        experienceLevel,
        goal,
        userMessage: userMessage.trim(),
      });

      setIsSubmitted(true);
    } catch (err) {
      console.error(err);
      setErrorText('예약 신청 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedProgramObj = PROGRAMS.find((p) => p.id === selectedProgram) || PROGRAMS[0];
  const selectedInstructorObj = INSTRUCTORS.find((i) => i.id === selectedInstructor);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed inset-0 z-55 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-surface rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl border border-outline pointer-events-auto relative max-h-[90vh] flex flex-col bg-surface">
              {/* Header */}
              <div className="p-6 border-b border-outline-variant/60 flex justify-between items-center bg-surface-container">
                <div className="flex items-center gap-2">
                  <ClipboardCheck className="w-5 h-5 text-primary" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-primary">체험 레슨 & 방문 상담 신청</h3>
                    <p className="text-[10px] text-secondary font-sans">REVEON PILATES CONSULTATION SYSTEM</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 hover:bg-surface-container-high text-secondary hover:text-primary rounded-full transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body Form */}
              <div className="overflow-y-auto flex-1 p-6 sm:p-8 space-y-6">
                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Input error banner */}
                    {errorText && (
                      <div className="p-3 bg-error-container text-on-error-container text-xs rounded-xl flex items-center gap-2 font-sans border border-error/20">
                        <ShieldAlert className="w-4.5 h-4.5 text-error shrink-0" />
                        <span>{errorText}</span>
                      </div>
                    )}

                    {/* Step 1: User Info */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[11px] font-accent font-bold text-on-surface-variant uppercase tracking-wider">
                          예약 고객 성함 *
                        </label>
                        <input
                          type="text"
                          required
                          value={userName}
                          onChange={(e) => setUserName(e.target.value)}
                          placeholder="성함 입력"
                          className="w-full p-3 text-sm bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[11px] font-accent font-bold text-on-surface-variant uppercase tracking-wider">
                          휴대폰 연락처 *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="010-0000-0000"
                          className="w-full p-3 text-sm bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Step 2: Program and Instructor */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[11px] font-accent font-bold text-on-surface-variant uppercase tracking-wider">
                          신청 레슨 프로그램 *
                        </label>
                        <select
                          value={selectedProgram}
                          onChange={(e) => setSelectedProgram(e.target.value)}
                          className="w-full p-3 text-sm bg-surface-container-low border border-outline-variant rounded-xl focus:outline-none focus:border-primary cursor-pointer text-on-surface"
                        >
                          {PROGRAMS.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.title} ({p.type})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[11px] font-accent font-bold text-on-surface-variant uppercase tracking-wider">
                          희망 담당 강사
                        </label>
                        <select
                          value={selectedInstructor}
                          onChange={(e) => setSelectedInstructor(e.target.value)}
                          className="w-full p-3 text-sm bg-surface-container-low border border-outline-variant rounded-xl focus:outline-none focus:border-primary cursor-pointer text-on-surface"
                        >
                          <option value="any">무관 (최적 배정)</option>
                          {INSTRUCTORS.map((i) => (
                            <option key={i.id} value={i.id}>
                              {i.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Step 3: Preferred Date and Time */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[11px] font-accent font-bold text-on-surface-variant uppercase tracking-wider">
                          희망 방문일 *
                        </label>
                        <input
                          type="date"
                          required
                          value={prefDate}
                          onChange={(e) => setPrefDate(e.target.value)}
                          className="w-full p-3 text-sm bg-surface-container-low border border-outline-variant rounded-xl focus:outline-none focus:border-primary cursor-pointer text-on-surface"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[11px] font-accent font-bold text-on-surface-variant uppercase tracking-wider">
                          희망 방문시간 *
                        </label>
                        <select
                          value={prefTime}
                          onChange={(e) => setPrefTime(e.target.value)}
                          className="w-full p-3 text-sm bg-surface-container-low border border-outline-variant rounded-xl focus:outline-none focus:border-primary cursor-pointer text-on-surface"
                        >
                          {['08:00', '09:30', '10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00', '20:30'].map(
                            (time) => (
                              <option key={time} value={time}>
                                {time}
                              </option>
                            )
                          )}
                        </select>
                      </div>
                    </div>

                    {/* Step 4: Level and Goal */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[11px] font-accent font-bold text-on-surface-variant uppercase tracking-wider">
                          필라테스 경험 유무
                        </label>
                        <div className="grid grid-cols-3 gap-1 bg-surface-container-low p-1 border border-outline-variant rounded-xl">
                          {[
                            { id: 'beginner', label: '무경험' },
                            { id: 'intermediate', label: '1년 미만' },
                            { id: 'advanced', label: '1년 이상' },
                          ].map((level) => (
                            <button
                              key={level.id}
                              type="button"
                              onClick={() => setExperienceLevel(level.id)}
                              className={`py-1.5 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                                experienceLevel === level.id
                                  ? 'bg-primary text-on-primary shadow-xs'
                                  : 'text-on-surface-variant hover:text-primary'
                              }`}
                            >
                              {level.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[11px] font-accent font-bold text-on-surface-variant uppercase tracking-wider">
                          최우선 운동 목적
                        </label>
                        <select
                          value={goal}
                          onChange={(e) => setGoal(e.target.value)}
                          className="w-full p-2 text-xs bg-surface-container-low border border-outline-variant rounded-xl focus:outline-none focus:border-primary cursor-pointer text-on-surface"
                        >
                          <option value="posture">체형 교정 & 거북목 개선</option>
                          <option value="pain">근골격계 만성 통증 완화</option>
                          <option value="diet">다이어트 & 코어 근력</option>
                          <option value="prenatal">산전산후 특수 케어</option>
                          <option value="rehab">수술 후 기능 재활 운동</option>
                        </select>
                      </div>
                    </div>

                    {/* Step 5: Custom Message / Quote Details */}
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-accent font-bold text-on-surface-variant uppercase tracking-wider">
                        기타 문의 및 요청사항
                      </label>
                      <textarea
                        rows={3}
                        value={userMessage}
                        onChange={(e) => setUserMessage(e.target.value)}
                        placeholder="특이 증상이나 통증 부위가 있으시다면 자세히 적어주세요."
                        className="w-full p-3 text-xs bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold font-accent shadow-md hover:bg-primary/95 transition-all text-xs flex justify-center items-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>신청서 전송 중...</span>
                        </>
                      ) : (
                        <span>체험 예약 신청서 송신하기</span>
                      )}
                    </button>
                  </form>
                ) : (
                  // Gorgeous success receipt certificate
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-6 text-center py-4"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-fixed-dim text-primary mx-auto">
                      <Check className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-accent font-bold text-[#7fa58a] tracking-widest uppercase flex items-center justify-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        REVEON PILATES APPOINTMENT CONFIRMED
                      </span>
                      <h4 className="font-display text-2xl font-bold text-primary">예약 신청 접수 완료!</h4>
                      <p className="font-sans text-xs text-secondary leading-relaxed max-w-sm mx-auto">
                        <strong>{userName}</strong>님의 오가닉 필라테스 체험 레슨 신청서가 리브온 전용 데스크로 완벽하게 인입되었습니다.
                      </p>
                    </div>

                    {/* Detailed Printable Receipt Frame */}
                    <div className="bg-surface-container-low p-6 rounded-2xl border border-dashed border-outline-variant text-left space-y-3.5 text-xs font-sans">
                      <div className="flex justify-between text-secondary border-b border-outline-variant/60 pb-2.5">
                        <span>예약 접수 번호</span>
                        <span className="font-mono font-bold text-on-surface">REV-{Math.floor(100000 + Math.random() * 900000)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-secondary">신청자 성함</span>
                        <strong className="text-on-surface">{userName} ({phone})</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-secondary">선택 프로그램</span>
                        <strong className="text-on-surface">{selectedProgramObj.title} ({selectedProgramObj.type})</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-secondary">배정 희망 강사</span>
                        <strong className="text-on-surface">
                          {selectedInstructor === 'any' ? '최적 강사 자동 매칭' : selectedInstructorObj?.name}
                        </strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-secondary">예정 상담 일시</span>
                        <strong className="text-primary font-accent">
                          {prefDate} {prefTime}
                        </strong>
                      </div>
                      <div className="flex justify-between border-t border-outline-variant/60 pt-2.5 text-secondary">
                        <span>우선 운동 목적</span>
                        <strong className="text-on-surface-variant font-normal">
                          {goal === 'posture' ? '체형 교정 & 거북목 개선' : goal === 'pain' ? '통증 완화' : '근력 & 다이어트'}
                        </strong>
                      </div>
                    </div>

                    {/* Quick guides block */}
                    <div className="bg-primary/5 p-4 rounded-xl text-left text-[11px] text-on-surface-variant leading-relaxed space-y-1">
                      <span className="block font-bold text-primary mb-1">💡 첫 방문 시 준비 및 확인 가이드:</span>
                      <p>1. 관절과 근육 정렬의 정밀 분석을 위해 <strong>비침습성 슬림 피팅 복장</strong>을 착용해 주세요.</p>
                      <p>2. 위생 및 안전을 위해 <strong>토삭스(미끄럼방지 양말)</strong>를 꼭 챙겨주세요. (센터 내 구매도 가능)</p>
                      <p>3. 예약 시작 <strong>10분 전에</strong> 미리 내방하시어 편안한 차(Tea)와 함께 인바디를 측정해 주세요.</p>
                    </div>

                    <div className="pt-4 flex gap-2">
                      <button
                        onClick={onClose}
                        className="flex-1 bg-primary text-on-primary py-3 rounded-xl font-bold font-accent text-xs shadow-md hover:bg-primary/95 transition-all"
                      >
                        상담 확정증 닫기
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
