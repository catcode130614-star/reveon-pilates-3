import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, User, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

interface KakaoChatProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: (msgText?: string) => void;
}

export default function KakaoChat({ isOpen, onClose, onOpenBooking }: KakaoChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: '안녕하세요! 프리미엄 오가닉 필라테스 리브온(REVEON) 1:1 실시간 상담봇입니다. 🌿\n\n오늘의 건강한 움직임을 위해 무엇을 도와드릴까요?',
      time: '오후 12:30'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const quickReplies = [
    { text: '🌿 1회 체험 레슨 신청하기', action: 'book' },
    { text: '💰 수강료 할인 및 가격 문의', action: 'price' },
    { text: '🚗 위치 및 주차 지원 안내', action: 'parking' },
    { text: '💪 체형 교정/거북목 개선 효과', action: 'effect' }
  ];

  const handleSendMessage = (text: string, isFromUser = true) => {
    if (!text.trim()) return;

    const currentTime = new Date().toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    if (isFromUser) {
      setMessages((prev) => [...prev, { sender: 'user', text, time: currentTime }]);
      setInputText('');
      simulateBotReply(text);
    } else {
      setMessages((prev) => [...prev, { sender: 'bot', text, time: currentTime }]);
    }
  };

  const simulateBotReply = (userQuery: string) => {
    setIsTyping(true);

    setTimeout(() => {
      let replyText = '';

      if (userQuery.includes('체험') || userQuery.includes('예약') || userQuery.includes('book')) {
        replyText = '🌿 리브온 필라테스는 첫 방문 고객님들을 위한 [1회 정밀 체형 분석 + 1:1 기구 필라테스 체험] 패키지를 특별 웰컴가로 운영 중입니다!\n\n아래의 [체험 예약 신청] 버튼을 누르시거나 직접 성함과 원하시는 날짜를 여기에 남겨주시면 즉시 배정해 드리겠습니다.';
      } else if (userQuery.includes('가격') || userQuery.includes('수강료') || userQuery.includes('할인') || userQuery.includes('price')) {
        replyText = '💰 리브온 수강료 혜택 안내입니다!\n\n현재 수강료 계산기를 통해 계산해 보신 특별 혜택가(최대 25% 다회 할인 및 신규 가입 10% 중복 추가 우대)가 동일하게 적용됩니다.\n\n회당 단가는 1:1 개인 레슨의 경우 8만원대, 4:1 소그룹 레슨은 회당 3만원대 수준으로 수강이 가능하십니다. 구체적인 패키지 견적이 궁금하시다면 수강료 계산기를 이용해 보시거나, 지금 연락처를 남겨주시면 정밀 유선 안내를 드리겠습니다.';
      } else if (userQuery.includes('위치') || userQuery.includes('주차') || userQuery.includes('오시는') || userQuery.includes('parking')) {
        replyText = '🚗 리브온 필라테스 위치 및 주차 안내입니다!\n\n- 위치: 서울특별시 강남구 테헤란로 123 (리브온빌딩 4층)\n- 지하철: 강남역(신분당선) 5번 출구에서 테헤란로 방향으로 단 도보 3분 거리에 있습니다.\n- 주차 지원: 리브온 빌딩 지하 1층 및 지하 2층에 넓고 쾌적한 주차공간이 확보되어 있으며, 운동 수강 회원께는 매 방문마다 최대 2시간 전액 무료 주차권을 증정해 드립니다.';
      } else if (userQuery.includes('거북목') || userQuery.includes('효과') || userQuery.includes('체형') || userQuery.includes('effect')) {
        replyText = '💪 체형 교정 및 거북목 개선 효과 안내입니다!\n\n사무직 직장인분들이 많이 겪으시는 거북목, 둥근 어깨(라운드숄더)의 경우 개별 맞춤 정렬 시퀀스를 통해 주 2~3회 기준 약 10회 이내로 통증 및 뻐근함이 완화되며, 30회 세션 전후로는 본인뿐 아니라 지인분들이 알아보실 만큼 곧고 아름다운 목/어깨 라인 변화를 선사해 드립니다.';
      } else {
        replyText = '전달해 주신 소중한 문의 감사합니다! 🌿\n\n문의하신 내용에 대해 물리치료사 자격을 보유한 김민지 원장 또는 전담 치유 강사가 확인 후 상세하게 직접 피드백을 전달드릴 예정입니다. 혹시 원활한 매칭을 위해 성함과 휴대폰 번호를 남겨 주실 수 있으실까요?';
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: replyText,
          time: new Date().toLocaleTimeString('ko-KR', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          })
        }
      ]);
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickClick = (item: { text: string; action: string }) => {
    handleSendMessage(item.text, true);
    if (item.action === 'book') {
      setTimeout(() => {
        onOpenBooking('[상담봇 예약 인입] 카카오 실시간 체험 상담 연동 신청');
      }, 1500);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop for mobile to prevent background interaction */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/10 z-45 md:hidden"
          />

          {/* Kakao Styled Chat Shell */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-[360px] sm:w-[380px] h-[550px] bg-[#BACEE0] rounded-3xl overflow-hidden shadow-2xl border border-[#A2B5C6] z-50 flex flex-col font-sans"
          >
            {/* Header Yellow/Charcoal Kakao Accent */}
            <div className="bg-[#FFE500] text-[#3C1E1E] p-4 flex justify-between items-center shadow-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 bg-[#3C1E1E] rounded-full flex items-center justify-center text-[#FFE500] font-bold text-lg shadow-inner">
                  🌿
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-tight text-shadow-sm flex items-center gap-1">
                    리브온 실시간 상담봇
                    <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse" />
                  </h4>
                  <p className="text-[10px] opacity-75 font-semibold">카카오톡 1:1 오가닉 웰니스 어시스턴트</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1 text-[#3C1E1E]/80 hover:text-[#3C1E1E] hover:bg-black/5 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages Scrolling Window */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, index) => {
                const isBot = msg.sender === 'bot';
                return (
                  <div key={index} className={`flex items-start gap-2 ${!isBot ? 'flex-row-reverse' : ''}`}>
                    {isBot && (
                      <div className="w-8 h-8 bg-[#3C1E1E] rounded-full flex items-center justify-center text-xs shadow shrink-0 select-none">
                        🌿
                      </div>
                    )}
                    <div className="max-w-[70%] space-y-0.5">
                      {isBot && (
                        <span className="text-[10px] text-on-surface-variant font-bold ml-1">
                          리브온 안내데스크
                        </span>
                      )}
                      <div className="flex items-end gap-1.5">
                        <div
                          className={`p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap shadow-xs ${
                            isBot
                              ? 'bg-white text-on-surface rounded-tl-none'
                              : 'bg-[#FFE500] text-[#3C1E1E] rounded-tr-none'
                          }`}
                        >
                          {msg.text}
                        </div>
                        <span className="text-[9px] text-[#556677] shrink-0 select-none">{msg.time}</span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Bot Typing Indicator */}
              {isTyping && (
                <div className="flex items-start gap-2">
                  <div className="w-8 h-8 bg-[#3C1E1E] rounded-full flex items-center justify-center text-xs shadow shrink-0">
                    🌿
                  </div>
                  <div className="bg-white p-3.5 rounded-2xl rounded-tl-none text-xs text-secondary shadow-xs flex items-center gap-1">
                    <span>메시지 분석 중</span>
                    <span className="animate-bounce">.</span>
                    <span className="animate-bounce [animation-delay:0.2s]">.</span>
                    <span className="animate-bounce [animation-delay:0.4s]">.</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Helper Button Carousel */}
            <div className="p-3 bg-white/70 backdrop-blur-sm border-t border-[#A2B5C6]/40 flex gap-2 overflow-x-auto hide-scrollbar select-none shrink-0">
              {quickReplies.map((reply) => (
                <button
                  key={reply.text}
                  onClick={() => handleQuickClick(reply)}
                  className="bg-white hover:bg-[#FFE500]/10 border border-[#A2B5C6] text-on-surface-variant font-semibold hover:text-primary hover:border-primary text-[10px] px-3.5 py-2.5 rounded-full whitespace-nowrap transition-all shadow-xs cursor-pointer flex items-center gap-0.5 shrink-0"
                >
                  {reply.text}
                  <ChevronRight className="w-3 h-3 text-secondary" />
                </button>
              ))}
            </div>

            {/* Message Input Bar */}
            <div className="p-3.5 bg-white border-t border-[#D9D9D9] flex gap-2 shrink-0">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
                placeholder="문의하실 내용을 입력해 주세요..."
                className="flex-1 px-3 py-2.5 text-xs bg-[#F2F2F2] border border-transparent rounded-lg focus:outline-none focus:bg-white focus:border-[#FFE500] text-on-surface"
              />
              <button
                onClick={() => handleSendMessage(inputText)}
                className="bg-[#FFE500] hover:bg-[#FFE500]/90 text-[#3C1E1E] p-2.5 rounded-lg transition-all cursor-pointer shadow-sm active:scale-95"
              >
                <Send className="w-4 h-4 fill-current text-[#3C1E1E]" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
