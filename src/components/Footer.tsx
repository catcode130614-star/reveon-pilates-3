import { Instagram, MessageSquare, Compass, Shield } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-container-low border-t border-outline-variant/60">
      <div className="max-w-7xl mx-auto py-16 px-6 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
          <div className="space-y-4 max-w-sm">
            <div className="flex items-center">
              <img
                src="https://postfiles.pstatic.net/MjAyNjA2MjRfOTQg/MDAxNzgyMjg0ODcyNDk4.Rm8cO89MBnPH8yMbcDF9e77X2jBqvuoA3modMTSgiZgg.ycVx2GxNkKESVRoDdJfiZhbivYzCe_bkSfqVLgWqEQEg.PNG/%EB%A0%88%EB%B8%8C%EC%98%A8_%EB%B0%B0%EA%B2%BD%EC%A0%9C%EA%B1%B0.png?type=w966"
                alt="REVEON PILATES"
                className="w-[60px] h-[60px] object-contain"
                style={{ filter: 'contrast(1.3) saturate(1.45) brightness(1.05) drop-shadow(0px 2px 4px rgba(0,0,0,0.12))' }}
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              당신의 몸과 마음을 채우는 프리미엄 기구 필라테스 스튜디오, 리브온입니다. 건강한 균형과 바른 물리치료학적 움직임을 위한 아름다운 첫 걸음을 함께하세요.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div className="space-y-4">
              <h6 className="text-primary font-bold font-accent text-xs tracking-wider uppercase">Sitemap</h6>
              <ul className="space-y-2 text-xs text-on-surface-variant font-sans">
                <li>
                  <a href="#home" className="hover:text-primary transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#studio-intro" className="hover:text-primary transition-colors">
                    About Studio
                  </a>
                </li>
                <li>
                  <a href="#programs" className="hover:text-primary transition-colors">
                    Lessons & Fee
                  </a>
                </li>
                <li>
                  <a href="#teachers" className="hover:text-primary transition-colors">
                    Elite Teachers
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h6 className="text-primary font-bold font-accent text-xs tracking-wider uppercase">Support</h6>
              <ul className="space-y-2 text-xs text-on-surface-variant font-sans">
                <li>
                  <a href="#location" className="hover:text-primary transition-colors">
                    Map Location
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-primary transition-colors">
                    FAQ Help
                  </a>
                </li>
                <li>
                  <a href="#transformation" className="hover:text-primary transition-colors">
                    Transformation Case
                  </a>
                </li>
                <li>
                  <a href="#programs" className="hover:text-primary transition-colors">
                    Online Calculator
                  </a>
                </li>
                <li>
                  <a href="#admin" className="hover:text-primary font-semibold transition-colors flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5 text-primary" />
                    Admin Panel
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4 col-span-2 sm:col-span-1">
              <h6 className="text-primary font-bold font-accent text-xs tracking-wider uppercase">Social Channel</h6>
              <div className="flex gap-2.5">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-primary/15 hover:text-primary transition-all shadow-xs cursor-pointer"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#chat"
                  className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-primary/15 hover:text-primary transition-all shadow-xs"
                  aria-label="KakaoTalk Channel"
                >
                  <MessageSquare className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-outline-variant/60 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-on-surface-variant font-sans select-none">
          <p>© {currentYear} REVEON PILATES. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:underline hover:text-primary">
              Privacy Policy
            </a>
            <a href="#" className="hover:underline hover:text-primary">
              Terms of Service
            </a>
            <a href="#" className="hover:underline hover:text-primary">
              Refund Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
