import { Instructor, Program, Facility, FAQItem } from './types';

export const INSTRUCTORS: Instructor[] = [
  {
    id: 'instructor-1',
    name: '김민지 원장',
    role: 'Physical Therapy Specialist',
    specialization: '체형교정 & 재활 전문 커리큘럼 설계',
    image: 'https://postfiles.pstatic.net/MjAyNjA2MjRfMjc0/MDAxNzgyMjc4NzAxNzMx.004xMcgfIfKXDLJKteqyGdeFB2RijTjycc27g82-2yIg.999MFTpXXY1xkW7vLG5oFdzliXItiOKjqYwhMa2Z27Yg.PNG/%EA%B0%95%EC%82%AC3.png?type=w966',
    bio: '물리치료학 학사 및 국내 최고 재활기관 출신으로, 개개인의 체형 불균형 및 통증 원인을 완벽 분석하여 안전하고 과학적인 움직임을 설계합니다.',
    certifications: [
      '물리치료사 면허증 (보건복지부)',
      '국제 재활 필라테스 Comprehensive (Polestar)',
      '척추 정렬 교정 Specialist 수료',
      '산전산후 필라테스 지도 수료',
      '근막 이완 테라피 (IASTM) 전문가 코스'
    ]
  },
  {
    id: 'instructor-2',
    name: '이지아 강사',
    role: 'International Pilates Master',
    specialization: '산전산후 & 근력 강화 집중 클래스',
    image: 'https://postfiles.pstatic.net/MjAyNjA2MjRfMTA2/MDAxNzgyMjg0ODcxOTc5.I9X1VinmAQsCG97rp0Pu6sOL58GFx-VnCpowsTHbCrQg.FZP_d7gtVjJOlzwx5Ew38eVJQdfkcy7BgwlONylwAAcg.PNG/%EA%B0%95%EC%82%AC6.png?type=w966',
    bio: '해외 유수의 필라테스 아카데미 출신으로, 풍부한 임상 지식을 바탕으로 산모와 일반 회원 모두를 위한 안전하고 파워풀한 근력 증진 수업을 선사합니다.',
    certifications: [
      'Classic Pilates Comprehensive Teacher',
      '산전산후 여성 운동 전문가 수료 (APT)',
      '골반기저근 강화 운동 코스 이수',
      'Core Stabilization Technique 자격'
    ]
  },
  {
    id: 'instructor-3',
    name: '박서현 강사',
    role: 'Dance Background Expert',
    specialization: '유연성 개선 & 바디라인 전문 티칭',
    image: 'https://postfiles.pstatic.net/MjAyNjA2MjRfMjA2/MDAxNzgyMjg0ODcxNzE0.63DcgBrIPTj1Fa249WWWuEUvLuDps6qEyaK8IAuExBsg.KW84bn61DDxaLMxt3_Z7VTtOSw1ZS4RpzCT7OQMuJCgg.PNG/%EA%B0%95%EC%82%AC5.png?type=w966',
    bio: '무용 전공자 특유의 섬세함으로 흐르듯 우아하면서도 강력한 코어 트레이닝을 지도하여, 숨겨진 속근육을 발달시키고 길고 탄탄한 슬림 바디라인을 만들어 드립니다.',
    certifications: [
      '한양대학교 무용과 학사 졸업',
      '국제 필라테스 지도자 자격증 (BASI)',
      '발레핏 / 소도구 매트 트레이너 자격',
      '자세 교정 및 스트레칭 기법 이수'
    ]
  },
  {
    id: 'instructor-4',
    name: '김도현 강사',
    role: 'Holistic Body Care Master',
    specialization: '통증 완화 & 거북목 교정 시퀀스',
    image: 'https://postfiles.pstatic.net/MjAyNjA2MjRfMTEw/MDAxNzgyMjg0ODcxNzE4.UliNL0u4vK3Cg_4Rp-SIIm4JKyKDEq77zYh8Err27F0g.ViXYAAVzaU3Wlr-wfPDyaf4F6mkjl4Og0o0sm7a5n1kg.PNG/%EA%B0%95%EC%82%AC7.png?type=w966',
    bio: '일상 속 불균형한 정렬로 인한 어깨, 목 통증과 만성 피로를 해소하는 웰니스 디렉터입니다. 긴장된 신경계를 이완하는 힐링 필라테스를 설계합니다.',
    certifications: [
      '재활 기능 운동 전문가 수료',
      '근막 이완 마사지 테크닉 이수',
      '체형 분석 전문가 (MFT) 자격',
      '소도구 소그룹 재활 테크닉 자격'
    ]
  }
];

export const PROGRAMS: Program[] = [
  {
    id: 'program-1',
    title: '1:1 Private',
    type: '개인 맞춤형 레슨',
    description: '개인의 목적(통증 케어, 체형 교정, 산전산후)에 완벽히 맞춘 완전 1:1 집중 설계 레슨입니다.',
    icon: 'person',
    bgColor: 'bg-[#a8d0b3]/20',
    accentColor: '#42664e',
    features: [
      '3D 정밀 체형 분석 및 움직임 진단',
      '개인 컨디션 및 유연성별 실시간 시퀀스 조절',
      '프라이빗 단독 레슨 룸에서 안심 진행'
    ],
    pricePerSession: 88000
  },
  {
    id: 'program-2',
    title: '2:1 Duet',
    type: '듀엣 집중 레슨',
    description: '지인, 가족, 파트너와 함께 즐겁게 운동하며 개인의 집중도 또한 조밀하게 유지할 수 있는 레슨입니다.',
    icon: 'group',
    bgColor: 'bg-[#ede1d3]',
    accentColor: '#655d52',
    features: [
      '함께 도전하며 얻는 동기부여와 시너지',
      '1:1 대비 대단히 합리적인 가격의 밀착 코칭',
      '파트너간 스케줄에 따른 유연한 예약 조정'
    ],
    pricePerSession: 55000
  },
  {
    id: 'program-3',
    title: '4:1 Group',
    type: '소그룹 대기구 레슨',
    description: '합리적인 비용으로 건강한 에너지를 나누는 소그룹 수업으로, 정원 4인 이하의 셈세한 지도를 보장합니다.',
    icon: 'groups',
    bgColor: 'bg-[#dee4df]',
    accentColor: '#173a26',
    features: [
      '100% 기구 필라테스 (리포머, 체어, 스프링보드)',
      '초급부터 상급까지 수준별 맞춤 예약',
      '간편한 모바일 전용 수강신청 및 예약 변경'
    ],
    pricePerSession: 33000
  }
];

export const FACILITIES: Facility[] = [
  {
    id: 'facility-1',
    title: 'Main Reformer Room',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPue9oVk-r1yVkbOuqvUj4vzLjH184KaubzKsZwTt3TW97ALWiXOmGObluY9f59X_edcD2Xc0FtnPgdxuIdh8rNiz5kluOjcBxMFV8vVy9YEAVcRnkQoVl6N1qS0R3S-pvrpM1J-mPu8WZYBno40gPAApmDmDKxHYm8qap8bHBIzyW_dpUL8elTbUoX4kGxqgwEIum-YfXa-l6ndcGWrDGQ8mpKhYaMwjlESPBrz3v_wd2JJUBDsKK4qzeAfftbAwv36Py6s6gIg',
    description: '채광이 쏟아지는 화사한 메인 리포머 전용 룸입니다. 오가닉 목재로 제작된 최고급 기구를 제공합니다.'
  },
  {
    id: 'facility-2',
    title: 'Private Training Zone',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCF3KxUyURxf8vPfC2D7p0-6GoInH4VOFYsWmK7tV0tEmX8sSJQ07MWRLEeWbk_tu_RpnnbAhP887ZwiKUM4gOIfw2ZJyqXemnH31NSBclumQJtkvmpNb1LJPYTKPQ5d4-l9BvC0qt859q8sX73W9JFzYZQtMIAH7MyrviqD2AffuJ6C4lFwbUDn9AB-22t8Gge47la3u-IEyI0uqqnE_tWZcMURzDTI-aSUMFGG_JxRU3f0gSnDO9I_ejP371H92B6KNRby46LRg',
    description: '캐딜락, 바렐, 체어 등 다양한 클래식 기구들이 단독으로 완비된 최고급 1:1 집중 운동 Zone입니다.'
  },
  {
    id: 'facility-3',
    title: 'Premium Locker Room',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAt_3dL2__Ay1hEHWvzkQVNEYeNQKd4hjXu5L8k76TaFPeAMjpS333S8uO7di9Qwefdc1QvcUEIxacfUdjVejvtzAXk4QjE58BozZAxLf3crtcKH1TvHBGVd4oZrUBnMffN0ESzQHJlo8CPkx10ElCK1scgsOWzwE9HWKbjI5yc3iw6u52WVSX4UUotPZPawl22_Uy3N_0obRsaKxYsdSDN6XAT6Ky1mMsV48C-XRVcCTr7-FFsgLaA-DcSN78cat_3K8r2zoz7WA',
    description: '호텔식 고급 마감과 은은한 간접 조명, 오가닉 에센셜 어메니티를 구비한 아늑한 탈의실 및 사워 룸입니다.'
  },
  {
    id: 'facility-4',
    title: 'Lounge & Consultation',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    description: '전문 강사와의 체계적인 체형 상담 및 인바디 측정이 이루어지는 오가닉 티 라운지입니다.'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: '이용 안내',
    question: '필라테스가 완전히 처음인데, 수업을 따라갈 수 있을까요?',
    answer: '그럼요! 리브온의 강사진은 초보자 맞춤형 정렬 교육 전문가입니다. 특히 1:1이나 2:1뿐 아니라, 4:1 소그룹 레슨 또한 인원이 적기 때문에 강사가 한 분 한 분의 근육 쓰임과 관절 각도를 세심히 잡아드립니다. 첫 수업 전 강사에게 말씀해 주시면 더욱 상세히 케어해 드립니다.'
  },
  {
    id: 'faq-2',
    category: '예약 및 변경',
    question: '수업 예약 변경 및 취소 규정은 어떻게 되나요?',
    answer: '레슨 당일 취소는 원활한 강사 매칭 및 다른 회원분들의 예약을 위해 횟수가 차감됩니다. 예약 취소 및 변경은 레슨 전날 오후 6시까지 전용 모바일 앱 혹은 전화를 통해 언제든지 위약금 없이 가능합니다.'
  },
  {
    id: 'faq-3',
    category: '준비물',
    question: '수업 갈 때 어떤 옷과 준비물이 필요한가요?',
    answer: '몸의 정렬과 움직임을 정확히 관찰하기 위해 타이트한 요가복 또는 트레이닝복 착용을 권장합니다. 위생 및 안전(미끄럼 방지)을 위해 바닥에 그립이 있는 필라테스 전용 삭스(토삭스)를 꼭 착용해 주셔야 합니다. (토삭스는 스튜디오 데스크에서도 편리하게 구매하실 수 있습니다.)'
  },
  {
    id: 'faq-4',
    category: '시설',
    question: '주차 시설이나 탈의실이 마련되어 있나요?',
    answer: '네! 리브온 빌딩 지하 1층 및 2층에 넓은 전용 주차장이 마련되어 있으며, 센터 이용 고객께는 2시간 무료 주차권을 제공합니다. 또한 개별 락커 및 오가닉 수건, 에센셜 어메니티가 갖춰진 1인 프라이빗 샤워 시설이 완비되어 있습니다.'
  },
  {
    id: 'faq-5',
    category: '기타',
    question: '체형 교정과 거북목 통증 개선에는 보통 몇 회 정도 받아야 효과가 나나요?',
    answer: '주 2~3회 꾸준히 운동하실 경우, 보통 10회 내외로 어깨 결림이 해소되고 스스로 바른 자세를 인지하게 됩니다. 30회(약 3개월)에 도달하면 사진 비교(Before & After)를 통해 주변에서도 알아볼 정도로 눈에 띄는 거북목 개선과 탄탄해진 코어 라인의 변화를 확인하실 수 있습니다.'
  }
];
