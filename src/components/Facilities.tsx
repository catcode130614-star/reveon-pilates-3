import { useState } from 'react';
import { Eye, ChevronRight, Sparkles, X, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FACILITIES } from '../data';
import { Facility } from '../types';

export default function Facilities() {
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);

  return (
    <section id="facilities" className="py-24 bg-surface-container-low overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <div className="text-primary font-accent text-xs font-bold tracking-widest uppercase mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              PREMIUM SPACES
            </div>
            <h2 className="font-display text-3xl md:text-4.5xl font-bold text-primary">
              시설 안내
            </h2>
            <p className="text-secondary text-base mt-2">
              오가닉 원목과 친환경 마감재로 쾌적하고 아늑하게 연출된 리브온의 치유 공간
            </p>
          </div>
          <div className="hidden md:flex items-center gap-1 text-xs text-secondary font-accent font-semibold bg-surface-container p-2.5 rounded-full border border-outline-variant/50 select-none">
            <Info className="w-4 h-4 text-primary" />
            <span>사진을 클릭하여 상세한 공간 설명을 볼 수 있습니다.</span>
          </div>
        </div>
      </div>

      {/* Grid Layout conforming to max-w-7xl px-6 like other sections */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FACILITIES.map((fac, idx) => {
            return (
              <motion.div
                key={fac.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.6, 
                  delay: idx * 0.15 + 0.1,
                  ease: 'easeOut'
                }}
                className="group"
              >
                <div
                  onClick={() => setSelectedFacility(fac)}
                  className="relative w-full h-[280px] sm:h-[340px] md:h-[380px] rounded-2xl overflow-hidden cursor-pointer shadow-md group-hover:shadow-xl transition-all"
                >
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-[1.2s] group-hover:scale-105"
                    style={{ backgroundImage: `url('${fac.image}')` }}
                    referrerPolicy="no-referrer"
                  />
                  {/* Image dark mask hover */}
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/35 transition-all flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 bg-surface/90 text-primary p-3 rounded-full shadow-lg scale-90 group-hover:scale-100 transition-all duration-300">
                      <Eye className="w-5 h-5" />
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex justify-between items-start">
                  <div>
                    <h4 className="font-display text-lg sm:text-xl font-bold text-primary group-hover:text-primary-container transition-colors">
                      {fac.title}
                    </h4>
                    <p className="font-sans text-xs text-on-surface-variant mt-1 line-clamp-1">
                      {fac.description}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedFacility(fac)}
                    className="text-primary hover:text-primary-container transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox / Fullscreen Modal */}
      <AnimatePresence>
        {selectedFacility && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFacility(null)}
              className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 cursor-zoom-out"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed inset-0 z-55 flex items-center justify-center p-4 pointer-events-none"
            >
              <div className="bg-surface rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl border border-outline-variant pointer-events-auto relative">
                {/* Close Button */}
                <button
                  onClick={() => setSelectedFacility(null)}
                  className="absolute top-4 right-4 bg-black/40 text-white hover:bg-black/60 p-2 rounded-full transition-colors z-10"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="w-full h-[260px] sm:h-[400px] relative">
                  <img
                    src={selectedFacility.image}
                    alt={selectedFacility.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <h3 className="absolute bottom-6 left-6 font-display text-2xl sm:text-3xl font-bold text-white">
                    {selectedFacility.title}
                  </h3>
                </div>

                <div className="p-6 sm:p-8 space-y-4 bg-surface">
                  <div className="flex items-center gap-1.5 text-primary text-xs font-accent font-bold uppercase tracking-wider">
                    <span>ORGANIC SPACE DIRECTORY</span>
                  </div>
                  <p className="font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {selectedFacility.description}
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-outline-variant/60 text-xs text-secondary font-sans">
                    <div>
                      <span className="block font-bold text-on-surface mb-1">인테리어 컨셉</span>
                      <span>Warm Minimalist (오가닉 원목 & 친환경 흙마감)</span>
                    </div>
                    <div>
                      <span className="block font-bold text-on-surface mb-1">안심 방역 관리</span>
                      <span>시간별 친환경 살균 탈취 & 공기청정기 항시 작동</span>
                    </div>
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
