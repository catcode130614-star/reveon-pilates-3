import { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Search, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: '전체 자주 묻는 질문' },
    { id: '이용 안내', label: '레슨 이용 안내' },
    { id: '예약 및 변경', label: '예약 및 일정 관리' },
    { id: '시설', label: '주차 및 스튜디오 편의' },
    { id: '기타', label: '효과 및 추천 주기' }
  ];

  // Filter FAQs based on query and category
  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesQuery =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const toggleExpand = (id: string) => {
    if (expandedFaqId === id) {
      setExpandedFaqId(null);
    } else {
      setExpandedFaqId(id);
    }
  };

  return (
    <section id="faq" className="py-24 bg-surface-container-low">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 space-y-3">
          <div className="text-primary font-accent text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="font-display text-3xl md:text-4.5xl font-bold text-primary">
            자주 묻는 질문
          </h2>
          <p className="text-secondary text-base">
            리브온 필라테스를 시작하시는 분들을 위한 상세 통합 가이드라인
          </p>
        </div>

        {/* Search Bar Widget */}
        <div className="relative mb-10 max-w-lg mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-secondary" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="궁금하신 질문 키워드를 입력해 보세요... (예: 거북목, 주차, 토삭스)"
            className="w-full pl-11 pr-4 py-3.5 bg-surface-container-lowest border border-outline-variant/80 rounded-2xl text-xs sm:text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all text-on-surface"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 select-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`py-2 px-3.5 rounded-full text-xs font-bold font-accent transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant/40 hover:bg-surface-container'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordion FAQ list */}
        <div className="space-y-4">
          <AnimatePresence initial={false}>
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const isExpanded = expandedFaqId === faq.id;
                return (
                  <motion.div
                    key={faq.id}
                    layout
                    className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl shadow-sm overflow-hidden"
                  >
                    <button
                      onClick={() => toggleExpand(faq.id)}
                      className="w-full text-left p-6 flex justify-between items-center gap-4 hover:bg-surface-container-low/30 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className="p-1.5 bg-primary/10 rounded-lg text-primary text-xs font-accent font-bold tracking-wider shrink-0 select-none hidden sm:inline-block">
                          Q
                        </span>
                        <span className="font-sans text-xs sm:text-sm md:text-base font-bold text-primary leading-snug">
                          {faq.question}
                        </span>
                      </div>
                      <span className="text-secondary shrink-0">
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                        >
                          <div className="px-6 pb-6 pt-2 border-t border-dashed border-outline-variant/60">
                            <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed whitespace-pre-wrap pl-0 sm:pl-9">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            ) : (
              <div className="p-12 text-center text-secondary text-sm font-sans">
                검색하신 조건에 부합하는 질문 및 가이드라인이 없습니다.
                <br />
                <span className="text-xs text-primary font-bold block mt-2 cursor-pointer" onClick={() => setSearchQuery('')}>
                  전체 FAQ 목록으로 복원하기
                </span>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
