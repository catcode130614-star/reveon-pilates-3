import { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Import components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Facilities from './components/Facilities';
import Teachers from './components/Teachers';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import Location from './components/Location';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';
import KakaoChat from './components/KakaoChat';
import SubpageHeader from './components/SubpageHeader';
import SubpageCTA from './components/SubpageCTA';
import AdminPanel from './components/AdminPanel';

export default function App() {
  // Modal states
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Pre-filled booking state from quote calculations or schedules
  const [initialBookingMsg, setInitialBookingMsg] = useState('');
  const [initialProgramId, setInitialProgramId] = useState('');

  // Routing State
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (!hash || hash === '#' || hash === '#home') {
        setCurrentPage('home');
      } else if (hash === '#studio-intro' || hash === '#/studio') {
        setCurrentPage('studio');
      } else if (hash === '#programs' || hash === '#/programs') {
        setCurrentPage('programs');
      } else if (hash === '#facilities' || hash === '#/facilities') {
        setCurrentPage('facilities');
      } else if (hash === '#teachers' || hash === '#/teachers') {
        setCurrentPage('teachers');
      } else if (hash === '#transformation' || hash === '#/transformation') {
        setCurrentPage('transformation');
      } else if (hash === '#location' || hash === '#/location') {
        setCurrentPage('location');
      } else if (hash === '#faq' || hash === '#/faq') {
        setCurrentPage('faq');
      } else if (hash === '#admin' || hash === '#/admin') {
        setCurrentPage('admin');
      }
      // Scroll to top instantly when page changes
      window.scrollTo({ top: 0, behavior: 'instant' as any });
    };

    handleHashChange(); // Run once on mount
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenInquiry = (customMsg = '', programId = '') => {
    setInitialBookingMsg(customMsg);
    setInitialProgramId(programId);
    setIsInquiryOpen(true);
  };

  const handleOpenTeacherBooking = (instructorId: string, instructorName: string) => {
    const customMsg = `[강사 지정 예약] ${instructorName} 강사님과 함께하는 1:1 체형 교정 체험 레슨을 희망합니다.`;
    handleOpenInquiry(customMsg, 'program-1');
  };

  const handleOpenChat = () => {
    setIsChatOpen(true);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-surface font-sans text-on-surface antialiased selection:bg-primary-fixed-dim selection:text-on-primary-container relative">
      {/* Navbar Header */}
      <Navbar
        onOpenInquiry={() => handleOpenInquiry()}
        onOpenChat={handleOpenChat}
        activePage={currentPage}
      />

      <AnimatePresence mode="wait">
        {currentPage === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Hero Header */}
            <Hero
              onOpenInquiry={() => handleOpenInquiry()}
              onOpenChat={handleOpenChat}
            />

            {/* About Section */}
            <About />

            {/* Programs List and Pricing Fee Calculator */}
            <Programs
              onSelectProgram={(programId, customText) => handleOpenInquiry(customText, programId)}
            />

            {/* Space Facilities snaps gallery */}
            <Facilities />

            {/* Teachers specialized filtration list */}
            <Teachers
              onSelectTeacher={handleOpenTeacherBooking}
            />

            {/* Posture transformation image slider */}
            <BeforeAfterSlider />

            {/* Contact schedules and Map deep linking */}
            <Location
              onOpenInquiry={(customText) => handleOpenInquiry(customText)}
            />

            {/* FAQ guidelines */}
            <FAQ />
          </motion.div>
        )}

        {currentPage === 'studio' && (
          <motion.div
            key="studio"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <SubpageHeader
              title="스튜디오"
              subtitle="자연을 닮은 따뜻한 원목 감성의 치유 공간에서 일상의 긴장을 내려놓고 온전한 쉼과 바른 변화를 맞이해보세요."
              category="스튜디오 소개"
            />
            <About />
            <SubpageCTA onOpenInquiry={() => handleOpenInquiry()} />
          </motion.div>
        )}

        {currentPage === 'programs' && (
          <motion.div
            key="programs"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <SubpageHeader
              title="프로그램"
              subtitle="해부학적 관절 정렬 분석을 기반으로 오직 한 사람만을 위해 정밀하게 설계되는 리브온의 고품격 일대일 커리큘럼입니다."
              category="수업 안내"
            />
            <Programs
              onSelectProgram={(programId, customText) => handleOpenInquiry(customText, programId)}
            />
            <SubpageCTA onOpenInquiry={() => handleOpenInquiry()} />
          </motion.div>
        )}

        {currentPage === 'facilities' && (
          <motion.div
            key="facilities"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <SubpageHeader
              title="시설 안내"
              subtitle="오가닉 원목 기구와 친환경 황토 마감재, 최고급 캐나다 메리튜 기구가 완비된 쾌적하고 아늑한 프라이빗 전용 공간입니다."
              category="공간 안내"
            />
            <Facilities />
            <SubpageCTA onOpenInquiry={() => handleOpenInquiry()} />
          </motion.div>
        )}

        {currentPage === 'teachers' && (
          <motion.div
            key="teachers"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <SubpageHeader
              title="강사진"
              subtitle="보건복지부 면허증을 보유한 물리치료 전문 분야 학사, 대형 병원 도수치료실 출신의 정예 일류 강사진을 소개합니다."
              category="전문 강사"
            />
            <Teachers
              onSelectTeacher={handleOpenTeacherBooking}
            />
            <SubpageCTA onOpenInquiry={() => handleOpenInquiry()} />
          </motion.div>
        )}

        {currentPage === 'transformation' && (
          <motion.div
            key="transformation"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <SubpageHeader
              title="변화 후기"
              subtitle="체형 교정, 거북목 및 척추 불균형 개선, 만성 통증 케어 등 회원님들이 직접 몸으로 경험하고 추천해주신 리얼 후기입니다."
              category="리얼 변화"
            />
            <BeforeAfterSlider />
            <SubpageCTA onOpenInquiry={() => handleOpenInquiry()} />
          </motion.div>
        )}

        {currentPage === 'location' && (
          <motion.div
            key="location"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <SubpageHeader
              title="오시는 길"
              subtitle="강남역 신분당선 도보 3분 거리에 위치하여 바쁜 일상 중에도 쉽고 편리하게 내원하여 건강한 루틴을 시작할 수 있습니다."
              category="상담 및 오시는길"
            />
            <Location
              onOpenInquiry={(customText) => handleOpenInquiry(customText)}
            />
            <SubpageCTA onOpenInquiry={() => handleOpenInquiry()} />
          </motion.div>
        )}

        {currentPage === 'faq' && (
          <motion.div
            key="faq"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <SubpageHeader
              title="자주 묻는 질문"
              subtitle="기구 필라테스를 처음 시작하시는 비기너 회원님들을 위해 예약 제도, 복장, 체험 등 주요 궁금증을 모아 안내해 드립니다."
              category="고객 안내"
            />
            <FAQ />
            <SubpageCTA onOpenInquiry={() => handleOpenInquiry()} />
          </motion.div>
        )}

        {currentPage === 'admin' && (
          <motion.div
            key="admin"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <AdminPanel />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Site map and social columns footer */}
      <Footer />

      {/* Sticky Widgets Container */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Floating KakaoTalk Interactive Chat Trigger */}
        <button
          onClick={handleOpenChat}
          className="w-14 h-14 bg-[#FFE500] hover:bg-[#FFE500]/90 text-[#3C1E1E] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all group relative cursor-pointer"
          aria-label="KakaoTalk Online Assistance"
        >
          <MessageCircle className="w-6 h-6 fill-current text-[#3C1E1E]" />
          <span className="absolute right-16 bg-surface-container border border-outline px-3 py-1.5 rounded-lg text-xs font-bold text-primary whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
            1:1 실시간 오가닉 문의
          </span>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-tertiary rounded-full border-2 border-white animate-bounce" />
        </button>

        {/* Floating Scroll To Top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={handleScrollToTop}
              className="w-14 h-14 bg-surface-container-highest hover:bg-surface-container-high border border-outline-variant text-primary rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all cursor-pointer"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-5 h-5 text-primary" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Global Booking Consultation Modal Form */}
      <InquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        initialMessage={initialBookingMsg}
        initialProgramId={initialProgramId}
      />

      {/* Kakao Talk live assistant chat sidebar */}
      <KakaoChat
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        onOpenBooking={(customMsg) => handleOpenInquiry(customMsg)}
      />
    </div>
  );
}
