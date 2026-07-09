import { useState, useEffect } from 'react';
import { Menu, X, CalendarDays, MessageSquare, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenInquiry: (programId?: string) => void;
  onOpenChat: () => void;
  activePage?: string;
}

export default function Navbar({ onOpenInquiry, onOpenChat, activePage = 'home' }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileStudioOpen, setIsMobileStudioOpen] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: '홈', href: '#home' },
    { 
      name: '스튜디오', 
      href: '#studio-intro',
      children: [
        { name: '스튜디오 소개', href: '#studio-intro' },
        { name: '시설 안내', href: '#facilities' },
        { name: '오시는 길', href: '#location' },
        { name: '자주 묻는 질문', href: '#faq' },
      ]
    },
    { name: '프로그램', href: '#programs' },
    { name: '강사진', href: '#teachers' },
    { name: '변화 후기', href: '#transformation' },
    { name: '관리자', href: '#admin' },
  ];

  const getActiveItem = (href: string) => {
    if (activePage === 'home' && href === '#home') return true;
    if (activePage === 'studio' && href === '#studio-intro') return true;
    if (activePage === 'programs' && href === '#programs') return true;
    if (activePage === 'facilities' && href === '#facilities') return true;
    if (activePage === 'teachers' && href === '#teachers') return true;
    if (activePage === 'transformation' && href === '#transformation') return true;
    if (activePage === 'location' && href === '#location') return true;
    if (activePage === 'faq' && href === '#faq') return true;
    if (activePage === 'admin' && href === '#admin') return true;
    return false;
  };

  const isItemActive = (item: any) => {
    if (item.children) {
      return item.children.some((child: any) => getActiveItem(child.href));
    }
    return getActiveItem(item.href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled || activePage !== 'home'
            ? 'bg-surface/90 glass-nav shadow-md border-b border-outline-variant py-1.5'
            : 'bg-transparent py-2.5'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a
            href="#home"
            className="flex items-center justify-center w-[80px] h-[80px] overflow-hidden"
          >
            <img
              src="https://postfiles.pstatic.net/MjAyNjA2MjRfOTQg/MDAxNzgyMjg0ODcyNDk4.Rm8cO89MBnPH8yMbcDF9e77X2jBqvuoA3modMTSgiZgg.ycVx2GxNkKESVRoDdJfiZhbivYzCe_bkSfqVLgWqEQEg.PNG/%EB%A0%88%EB%B8%8C%EC%98%A8_%EB%B0%B0%EA%B2%BD%EC%A0%9C%EA%B1%B0.png?type=w966"
              alt="REVEON PILATES"
              className="w-full h-full object-contain transition-all"
              style={{ filter: 'contrast(1.3) saturate(1.45) brightness(1.05) drop-shadow(0px 2px 4px rgba(0,0,0,0.12))' }}
              referrerPolicy="no-referrer"
            />
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex gap-8 items-center lg:ml-auto lg:mr-10">
            {menuItems.map((item) => {
              if (item.children) {
                const isActive = isItemActive(item);
                return (
                  <div
                    key={item.name}
                    className="relative py-2"
                    onMouseEnter={() => setIsDropdownOpen(true)}
                    onMouseLeave={() => setIsDropdownOpen(false)}
                  >
                    <button
                      className={`flex items-center gap-1 transition-colors font-accent text-sm font-semibold tracking-wider hover:scale-105 active:scale-95 cursor-pointer ${
                        isActive 
                          ? 'text-primary border-b-2 border-primary/80 pb-1' 
                          : 'text-secondary hover:text-primary pb-1'
                      }`}
                    >
                      <span>{item.name}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-1/2 -translate-x-1/2 mt-2 w-48 bg-surface-container border border-outline-variant rounded-2xl shadow-xl overflow-hidden py-2 z-50"
                        >
                          {item.children.map((child) => {
                            const isChildActive = getActiveItem(child.href);
                            return (
                              <a
                                key={child.name}
                                href={child.href}
                                onClick={() => setIsDropdownOpen(false)}
                                className={`block px-5 py-3 text-sm font-semibold transition-colors ${
                                  isChildActive
                                    ? 'bg-primary/10 text-primary border-l-4 border-primary pl-4'
                                    : 'text-secondary hover:text-primary hover:bg-surface-container-high'
                                }`}
                              >
                                {child.name}
                              </a>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              const isActive = getActiveItem(item.href);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`transition-colors font-accent text-sm font-semibold tracking-wider hover:scale-105 active:scale-95 pb-1 ${
                    isActive 
                      ? 'text-primary border-b-2 border-primary/80' 
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 items-center">
            <button
              onClick={() => onOpenInquiry()}
              className="hidden sm:flex bg-primary text-on-primary px-5 py-2 rounded-full font-accent text-sm font-bold shadow-md hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all items-center gap-1.5"
            >
              <CalendarDays className="w-4 h-4" />
              체험 수업
            </button>
            <button
              onClick={onOpenChat}
              className="bg-secondary-container text-on-secondary-container px-4 py-2 rounded-full font-accent text-sm font-bold shadow-sm hover:opacity-90 hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
            >
              <MessageSquare className="w-4 h-4 text-on-secondary-container" />
              문의하기
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-primary p-1.5 hover:bg-surface-container rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Side Navigation (Mobile Drawer) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 z-50 lg:hidden"
            />

            {/* Menu Panel */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 z-55 w-72 bg-surface p-6 flex flex-col justify-between shadow-2xl lg:hidden"
            >
              <div className="space-y-8">
                <div className="flex justify-between items-center border-b border-outline-variant pb-4">
                  <div>
                    <img
                      src="https://postfiles.pstatic.net/MjAyNjA2MjRfOTQg/MDAxNzgyMjg0ODcyNDk4.Rm8cO89MBnPH8yMbcDF9e77X2jBqvuoA3modMTSgiZgg.ycVx2GxNkKESVRoDdJfiZhbivYzCe_bkSfqVLgWqEQEg.PNG/%EB%A0%88%EB%B8%8C%EC%98%A8_%EB%B0%B0%EA%B2%BD%EC%A0%9C%EA%B1%B0.png?type=w966"
                      alt="REVEON PILATES"
                      className="h-8 w-auto object-contain"
                      style={{ filter: 'contrast(1.3) saturate(1.45) brightness(1.05) drop-shadow(0px 2px 4px rgba(0,0,0,0.12))' }}
                      referrerPolicy="no-referrer"
                    />
                    <p className="text-secondary text-[10px] font-accent tracking-wider mt-1.5 uppercase">Premium Organic Studio</p>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1.5 hover:bg-surface-container rounded-full text-secondary hover:text-primary transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                 <div className="flex flex-col gap-2 overflow-y-auto max-h-[60vh] pr-1">
                  {menuItems.map((item, index) => {
                    if (item.children) {
                      const isActive = isItemActive(item);
                      return (
                        <div key={item.name} className="flex flex-col gap-1">
                          <button
                            onClick={() => setIsMobileStudioOpen(!isMobileStudioOpen)}
                            className={`flex items-center justify-between p-3.5 rounded-xl font-accent font-semibold text-base transition-all w-full text-left cursor-pointer ${
                              isActive 
                                ? 'bg-primary/5 text-primary border-l-4 border-primary pl-2.5' 
                                : 'text-on-surface hover:text-primary hover:bg-surface-container'
                            }`}
                          >
                            <span>{item.name}</span>
                            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isMobileStudioOpen ? 'rotate-180' : ''}`} />
                          </button>
                          
                          <AnimatePresence initial={false}>
                            {isMobileStudioOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25, ease: 'easeInOut' }}
                                className="overflow-hidden pl-4 flex flex-col gap-1 border-l border-outline-variant/50 ml-5 my-1"
                              >
                                {item.children.map((child) => {
                                  const isChildActive = getActiveItem(child.href);
                                  return (
                                    <a
                                      key={child.name}
                                      href={child.href}
                                      onClick={() => setIsMobileMenuOpen(false)}
                                      className={`flex items-center justify-between p-2.5 rounded-lg font-accent text-sm font-medium transition-all ${
                                        isChildActive
                                          ? 'text-primary font-bold bg-primary/5'
                                          : 'text-secondary hover:text-primary hover:bg-surface-container-low'
                                      }`}
                                    >
                                      <span>{child.name}</span>
                                      <span className="text-primary-container font-light">→</span>
                                    </a>
                                  );
                                })}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    }

                    const isActive = getActiveItem(item.href);
                    return (
                      <motion.a
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.04 }}
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center justify-between p-3.5 rounded-xl font-accent font-semibold text-base transition-all ${
                          isActive 
                            ? 'bg-primary/10 text-primary border-l-4 border-primary pl-2.5' 
                            : 'text-on-surface hover:text-primary hover:bg-surface-container'
                        }`}
                      >
                        <span>{item.name}</span>
                        <span className="text-primary-container font-light">→</span>
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-outline-variant">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenInquiry();
                  }}
                  className="w-full bg-primary text-on-primary py-3.5 rounded-xl font-bold font-accent shadow-md hover:opacity-95 transition-opacity flex justify-center items-center gap-2"
                >
                  <CalendarDays className="w-5 h-5" />
                  체험 수업 예약
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenChat();
                  }}
                  className="w-full bg-secondary-container text-on-secondary-container py-3 rounded-xl font-bold font-accent flex justify-center items-center gap-2"
                >
                  <MessageSquare className="w-5 h-5" />
                  1:1 실시간 카카오톡 상담
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
