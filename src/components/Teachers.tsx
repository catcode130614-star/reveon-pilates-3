import { useState } from 'react';
import { Award, User, Sparkles, X, ChevronRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { INSTRUCTORS } from '../data';
import { Instructor } from '../types';

interface TeachersProps {
  onSelectTeacher: (instructorId: string, instructorName: string) => void;
}

export default function Teachers({ onSelectTeacher }: TeachersProps) {
  const [selectedInstructor, setSelectedInstructor] = useState<Instructor | null>(null);
  const [filterSpec, setFilterSpec] = useState<string>('all');

  // Map filters to keywords in role, specialization, or bio
  const filteredInstructors = INSTRUCTORS.filter((inst) => {
    if (filterSpec === 'all') return true;
    if (filterSpec === 'rehab') return inst.specialization.includes('체형교정') || inst.specialization.includes('재활') || inst.specialization.includes('교정');
    if (filterSpec === 'prenatal') return inst.specialization.includes('산전산후');
    if (filterSpec === 'strength') return inst.specialization.includes('근력') || inst.specialization.includes('유연성');
    if (filterSpec === 'pain') return inst.specialization.includes('통증') || inst.specialization.includes('완화');
    return true;
  });

  const handleSelectBook = (inst: Instructor) => {
    onSelectTeacher(inst.id, inst.name);
    setSelectedInstructor(null);
  };

  return (
    <section id="teachers" className="py-24 bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-accent text-xs font-bold tracking-widest uppercase mb-3 flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            ELITE TEACHERS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4.5xl font-bold text-primary mb-4"
          >
            강사진
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-secondary text-base"
          >
            물리치료사 면허 및 다수의 국제 인증을 취득한, 진심을 담은 베테랑 강사진
          </motion.p>

          {/* Quick Specialization Filters */}
          <div className="flex flex-wrap justify-center gap-2 mt-8 max-w-2xl mx-auto">
            {[
              { id: 'all', label: '전체 강사진' },
              { id: 'rehab', label: '재활 & 체형교정' },
              { id: 'prenatal', label: '산전산후 우대' },
              { id: 'strength', label: '근력 & 라인업' },
              { id: 'pain', label: '통증 완화 케어' },
            ].map((spec) => (
              <button
                key={spec.id}
                onClick={() => setFilterSpec(spec.id)}
                className={`py-2 px-4 rounded-full text-xs font-bold font-accent border transition-all cursor-pointer ${
                  filterSpec === spec.id
                    ? 'bg-primary text-on-primary border-primary shadow-sm'
                    : 'bg-surface-container/60 text-on-surface-variant border-outline-variant/60 hover:bg-surface-container'
                }`}
              >
                {spec.label}
              </button>
            ))}
          </div>
        </div>

        {/* Teachers List Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {INSTRUCTORS.map((inst, idx) => {
            const isVisible = filteredInstructors.some((fi) => fi.id === inst.id);
            return (
              <motion.div
                key={inst.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: isVisible ? 1 : 0.25, y: isVisible ? 0 : 15 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="text-center group flex flex-col justify-between h-full bg-surface-container-lowest p-4 rounded-2xl border border-outline-variant/50 hover:border-primary/30 transition-all shadow-sm"
              >
                <div>
                  <div
                    onClick={() => setSelectedInstructor(inst)}
                    className="relative w-full aspect-[3/4] mb-6 overflow-hidden rounded-2xl cursor-pointer shadow-md group-hover:shadow-lg transition-all"
                  >
                    <img
                      src={inst.image}
                      alt={inst.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/35 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center p-4">
                      <span className="bg-white/95 hover:bg-primary hover:text-on-primary text-primary text-xs font-accent font-bold px-5 py-3 rounded-full shadow-lg flex items-center gap-1.5 transform translate-y-3 group-hover:translate-y-0 scale-95 group-hover:scale-100 transition-all duration-300 cursor-pointer">
                        프로필 상세보기 <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                  <h4 className="font-display text-xl font-bold text-primary">{inst.name}</h4>
                  <p className="text-secondary text-xs font-accent font-semibold tracking-wider mt-1">
                    {inst.role}
                  </p>
                  <p className="text-on-surface-variant text-xs font-sans mt-2.5 px-2 line-clamp-2">
                    {inst.specialization}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-dashed border-outline-variant/80">
                  <button
                    onClick={() => setSelectedInstructor(inst)}
                    className="w-full py-2 px-3 rounded-lg bg-surface-container text-on-surface-variant hover:bg-primary/10 hover:text-primary font-accent text-xs font-bold transition-all flex items-center justify-center gap-1"
                  >
                    <Award className="w-4 h-4" />
                    약력 & 인증서 보기
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Teacher Detail Profiler Modal */}
      <AnimatePresence>
        {selectedInstructor && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedInstructor(null)}
              className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 cursor-pointer"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed inset-0 z-55 flex items-center justify-center p-4 pointer-events-none"
            >
              <div className="bg-surface rounded-3xl overflow-hidden max-w-2xl w-full shadow-2xl border border-outline pointer-events-auto relative max-h-[90vh] flex flex-col">
                {/* Close button */}
                <button
                  onClick={() => setSelectedInstructor(null)}
                  className="absolute top-4 right-4 bg-surface-container/80 text-secondary hover:text-primary p-2 rounded-full transition-all z-10 hover:scale-105"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="overflow-y-auto p-6 sm:p-10 space-y-6">
                  <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start border-b border-outline-variant/60 pb-6">
                    <img
                      src={selectedInstructor.image}
                      alt={selectedInstructor.name}
                      className="w-32 sm:w-36 aspect-[3/4] object-cover object-top rounded-2xl shadow-lg border border-outline-variant bg-surface-container-high"
                      referrerPolicy="no-referrer"
                    />
                    <div className="text-center sm:text-left space-y-2">
                      <div className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 rounded-full text-primary text-[10px] font-accent font-bold tracking-widest uppercase">
                        🌿 REVEON MASTER INSTRUCTOR
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-primary">
                        {selectedInstructor.name}
                      </h3>
                      <p className="text-secondary text-xs sm:text-sm font-accent font-semibold tracking-wider">
                        {selectedInstructor.role}
                      </p>
                      <p className="font-sans text-xs sm:text-sm text-primary font-semibold mt-1">
                        전공: {selectedInstructor.specialization}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-display text-sm font-bold text-on-surface uppercase tracking-wider flex items-center gap-2 border-b border-outline-variant pb-2">
                      <User className="w-4 h-4 text-primary" />
                      강사 소개말
                    </h4>
                    <p className="font-sans text-sm text-on-surface-variant leading-relaxed italic">
                      "{selectedInstructor.bio}"
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-display text-sm font-bold text-on-surface uppercase tracking-wider flex items-center gap-2 border-b border-outline-variant pb-2">
                      <Award className="w-4 h-4 text-primary" />
                      자격 및 면허사항
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedInstructor.certifications.map((cert) => (
                        <li key={cert} className="flex items-center gap-2 text-xs text-on-surface-variant font-sans">
                          <CheckCircle2 className="w-4.5 h-4.5 text-[#7fa58a] shrink-0" />
                          <span>{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-outline-variant flex gap-3">
                    <button
                      onClick={() => handleSelectBook(selectedInstructor)}
                      className="flex-1 bg-primary text-on-primary py-3.5 rounded-xl font-bold font-accent shadow-md hover:bg-primary/95 transition-all text-xs"
                    >
                      {selectedInstructor.name} 강사로 체험 예약하기
                    </button>
                    <button
                      onClick={() => setSelectedInstructor(null)}
                      className="px-6 bg-surface-container text-on-surface-variant hover:bg-surface-container-high py-3.5 rounded-xl font-bold font-accent text-xs transition-all"
                    >
                      닫기
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
