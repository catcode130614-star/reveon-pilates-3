import { useState } from 'react';
import { MapPin, Clock, Phone, Sparkles, Navigation, CalendarDays, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface LocationProps {
  onOpenInquiry: (message?: string) => void;
}

export default function Location({ onOpenInquiry }: LocationProps) {
  const [selectedDay, setSelectedDay] = useState<'today' | 'tomorrow' | 'after'>('today');

  // Simulated live slots
  const slotsData = {
    today: [
      { time: '09:00', status: 'available', instructor: '김민지 원장' },
      { time: '11:00', status: 'booked', instructor: '박서현 강사' },
      { time: '14:30', status: 'available', instructor: '이지아 강사' },
      { time: '16:00', status: 'booked', instructor: '최윤아 강사' },
      { time: '19:00', status: 'available', instructor: '최윤아 강사' },
      { time: '20:30', status: 'available', instructor: '이지아 강사' },
    ],
    tomorrow: [
      { time: '08:00', status: 'available', instructor: '이지아 강사' },
      { time: '10:00', status: 'available', instructor: '김민지 원장' },
      { time: '13:00', status: 'booked', instructor: '박서현 강사' },
      { time: '15:30', status: 'available', instructor: '최윤아 강사' },
      { time: '18:30', status: 'available', instructor: '김민지 원장' },
      { time: '20:00', status: 'available', instructor: '박서현 강사' },
    ],
    after: [
      { time: '09:30', status: 'available', instructor: '박서현 강사' },
      { time: '11:30', status: 'available', instructor: '이지아 강사' },
      { time: '14:00', status: 'available', instructor: '최윤아 강사' },
      { time: '17:00', status: 'available', instructor: '김민지 원장' },
      { time: '19:30', status: 'available', instructor: '김민지 원장' },
      { time: '21:00', status: 'booked', instructor: '이지아 강사' },
    ]
  };

  const currentSlots = slotsData[selectedDay];

  const handleSlotClick = (time: string, instructor: string) => {
    const dayLabel = selectedDay === 'today' ? '오늘' : selectedDay === 'tomorrow' ? '내일' : '모레';
    const message = `[실시간 간편 예약] ${dayLabel} ${time} (${instructor}) 체험 레슨 예약을 희망합니다.`;
    onOpenInquiry(message);
  };

  return (
    <section id="location" className="py-24 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Map & Landmark Visual Left */}
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="text-left">
              <div className="text-primary font-accent text-xs font-bold tracking-widest uppercase mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                STUDIO LOCATION
              </div>
              <h2 className="font-display text-3xl md:text-4.5xl font-bold text-primary">
                오시는 길
              </h2>
              <p className="text-secondary text-sm mt-1.5 leading-relaxed">
                강남역 신분당선 도보 3분 거리의 최상의 접근성을 지닌 프라이빗 치유 공간
              </p>
            </div>

            <div className="w-full h-[380px] rounded-3xl overflow-hidden ambient-shadow border border-outline-variant/60 relative group">
              {/* Map Graphic Layer */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-all duration-[8s] scale-100 group-hover:scale-105"
                style={{
                  backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDInzyGWJVH4UsHuT_rnuov9iEf0EEPH77a9IyZoUmIn-uyvxPG1VZbxtqkgcGwWu3hBWEGSmpQZBsFUfqIpBLTEFmQDv4ZGK8S4X0UC1c1R6ORCVbFii48lUX5jTOsk48ddHY2IxLvdPvIjDxUgDdDKt8s8pd0BN1nevllXbmSNAuVqXrKnTd5SCHJ1tvUs34vOeDapXpb8emmPCj3mC3oHgYAD7R30XA4gfAqhOV8oXiK7qAF1MeL4E9F2qKBlZt3_LcUTUjBBA')`,
                }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-all pointer-events-none" />

              {/* Pulsing Pin Marker */}
              <div className="absolute inset-0 flex flex-col items-center justify-center relative z-10 pointer-events-none">
                <div className="relative flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-12 w-12 rounded-full bg-tertiary opacity-30" />
                  <span className="relative inline-flex rounded-full h-5 w-5 bg-tertiary border-2 border-white" />
                </div>
                <div className="mt-2.5 bg-surface/95 backdrop-blur-sm p-3.5 rounded-2xl shadow-xl border border-outline text-center pointer-events-auto">
                  <p className="font-bold text-primary font-display text-xs tracking-wider">🌿 REVEON PILATES</p>
                  <p className="text-[10px] text-on-surface-variant font-sans mt-0.5">서울특별시 강남구 테헤란로 123</p>
                </div>
              </div>
            </div>

            {/* Address Text Blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2 font-sans text-xs">
              <div className="space-y-1.5 bg-surface-container p-5 rounded-2xl border border-outline-variant/40">
                <div className="flex items-center gap-1.5 text-primary font-bold">
                  <MapPin className="w-4.5 h-4.5" />
                  <span>Address</span>
                </div>
                <p className="text-on-surface-variant leading-relaxed font-semibold">
                  서울시 강남구 테헤란로 123
                  <br />
                  리브온빌딩 4층
                  <span className="block text-[10px] text-primary mt-1 font-bold">강남역 5번 출구 도보 3분</span>
                </p>
              </div>

              <div className="space-y-1.5 bg-surface-container p-5 rounded-2xl border border-outline-variant/40">
                <div className="flex items-center gap-1.5 text-primary font-bold">
                  <Clock className="w-4.5 h-4.5" />
                  <span>Hours</span>
                </div>
                <p className="text-on-surface-variant leading-relaxed">
                  평일 (Mon-Fri) <strong className="float-right text-primary">07:00 - 22:00</strong>
                  <br />
                  토요일 (Sat) <strong className="float-right text-primary">09:00 - 15:00</strong>
                  <br />
                  일요일 (Sun) <strong className="float-right text-tertiary font-bold">공식 휴무</strong>
                </p>
              </div>

              <div className="space-y-1.5 bg-surface-container p-5 rounded-2xl border border-outline-variant/40">
                <div className="flex items-center gap-1.5 text-primary font-bold">
                  <Phone className="w-4.5 h-4.5" />
                  <span>Contact</span>
                </div>
                <p className="text-on-surface-variant leading-relaxed">
                  전화번호: <strong>02-1234-5678</strong>
                  <br />
                  카카오 채널: <strong>리브온 필라테스</strong>
                  <span className="block text-[10px] text-[#7fa58a] mt-1 font-bold">주차 최대 2시간 전액 지원</span>
                </p>
              </div>
            </div>

            {/* Deep Map Link Button Pair */}
            <div className="flex gap-4 pt-2">
              <a
                href="https://map.naver.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3.5 bg-surface-container text-on-surface border border-outline hover:bg-surface-container-high rounded-xl font-bold font-accent text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer"
              >
                <Navigation className="w-4 h-4 text-primary" />
                네이버 지도 길찾기
              </a>
              <a
                href="https://map.kakao.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3.5 bg-surface-container text-on-surface border border-outline hover:bg-surface-container-high rounded-xl font-bold font-accent text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer"
              >
                <Navigation className="w-4 h-4 text-[#96482d]" />
                카카오 맵 길찾기
              </a>
            </div>
          </div>

          {/* Real-time Available Time Slots Check Right */}
          <div className="w-full lg:w-1/2 bg-surface-container p-6 md:p-10 rounded-3xl border border-outline-variant shadow-lg space-y-6">
            <div className="flex items-center gap-2 border-b border-outline-variant pb-4">
              <CalendarDays className="w-5 h-5 text-primary" />
              <div>
                <h4 className="font-display text-lg font-bold text-primary">실시간 예약 가능 타임스케줄</h4>
                <p className="text-secondary text-[11px] font-sans">원하는 빈 스케줄을 클릭하시면 즉시 예약 양식으로 연동됩니다.</p>
              </div>
            </div>

            {/* Calendar Day Picker Tabs */}
            <div className="grid grid-cols-3 gap-2 bg-surface-container-lowest p-1 rounded-xl border border-outline-variant/60">
              <button
                onClick={() => setSelectedDay('today')}
                className={`py-2 px-3 rounded-lg text-xs font-bold font-accent transition-all cursor-pointer ${
                  selectedDay === 'today'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                오늘 (Today)
              </button>
              <button
                onClick={() => setSelectedDay('tomorrow')}
                className={`py-2 px-3 rounded-lg text-xs font-bold font-accent transition-all cursor-pointer ${
                  selectedDay === 'tomorrow'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                내일 (Tomorrow)
              </button>
              <button
                onClick={() => setSelectedDay('after')}
                className={`py-2 px-3 rounded-lg text-xs font-bold font-accent transition-all cursor-pointer ${
                  selectedDay === 'after'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                모레 (After)
              </button>
            </div>

            {/* Time Slots Grid */}
            <div className="grid grid-cols-2 gap-3.5">
              {currentSlots.map((slot) => {
                const isAvailable = slot.status === 'available';
                return (
                  <button
                    key={slot.time}
                    disabled={!isAvailable}
                    onClick={() => handleSlotClick(slot.time, slot.instructor)}
                    className={`p-4 rounded-xl text-left border flex flex-col justify-between h-20 transition-all cursor-pointer ${
                      isAvailable
                        ? 'bg-surface-container-lowest border-outline-variant/60 hover:border-primary hover:shadow-md hover:-translate-y-0.5'
                        : 'bg-surface-container-high/40 border-outline-variant/30 opacity-40 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="font-display text-base font-bold text-primary">{slot.time}</span>
                      <span
                        className={`text-[9px] font-accent font-bold px-2 py-0.5 rounded-full ${
                          isAvailable ? 'bg-primary/10 text-primary' : 'bg-secondary/20 text-secondary'
                        }`}
                      >
                        {isAvailable ? '예약 가능' : '예약 마감'}
                      </span>
                    </div>
                    <div className="text-[10px] text-secondary font-sans mt-1">
                      담당: <strong>{slot.instructor}</strong>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/50 text-center text-xs text-on-surface-variant flex items-center justify-center gap-1.5 select-none font-sans">
              <CheckCircle className="w-4 h-4 text-primary shrink-0" />
              <span>실시간 스케줄은 15분 단위로 자동 연동·업데이트됩니다.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
