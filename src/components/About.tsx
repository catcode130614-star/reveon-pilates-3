import { Leaf, Award, Compass, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const values = [
    {
      icon: <Award className="w-6 h-6" />,
      title: '정밀 맞춤 분석',
      desc: '개인의 신체 특징과 통증 부위를 면밀히 해부학적으로 분석하여 안전하게 처방합니다.',
    },
    {
      icon: <Compass className="w-6 h-6" />,
      title: '과학적 정렬 코칭',
      desc: '단순 동작 반복을 넘어 뼈의 올바른 정렬과 건강한 관절각도 회복을 이끕니다.',
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: '심신 휴식과 리프레시',
      desc: '오가닉 아로마 향과 따스한 감성 인테리어 속에서 일상의 스트레스를 날려 버립니다.',
    },
  ];

  return (
    <div id="studio-intro">
      {/* Section 2: Brand Intro (Dark Sage green) */}
      <section className="bg-primary py-20 text-on-primary text-center relative overflow-hidden">
        {/* Subtle decorative vector lines */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,50 Q25,20 50,50 T100,50" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <path d="M0,30 Q25,60 50,30 T100,30" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </div>

        <div className="max-w-4xl mx-auto px-6 space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-on-primary/10 mb-2"
          >
            <Leaf className="w-6 h-6 text-[#c4ecce]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-2xl md:text-3.5xl font-bold tracking-widest text-[#ede1d3]"
          >
            스튜디오
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-sans text-base md:text-lg leading-relaxed text-on-primary/90 max-w-3xl mx-auto"
          >
            리브온 필라테스는 개인의 체형과 움직임을 세심하게 분석하여 건강한 균형과 바른 움직임을 만들어가는 기구 필라테스 스튜디오입니다. 
            단순한 운동을 넘어 삶의 질을 높이는 진정한 휴식과 활력을 제공하는 것을 목표로 합니다. 
            자연을 닮은 따뜻한 공간에서 당신의 몸과 마음을 채우는 소중한 시간을 경험해 보세요.
          </motion.p>
        </div>
      </section>

      {/* Philosophy Values Section (Under introductory statement) */}
      <section className="bg-surface py-16 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, idx) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-surface-container p-8 rounded-2xl border border-outline-variant/50 hover:border-primary/30 hover:shadow-xl hover:-translate-y-1.5 hover:bg-surface-container-high transition-all duration-300 flex flex-col items-start gap-4 group cursor-pointer"
              >
                <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-on-primary group-hover:rotate-6 group-hover:scale-110 transition-all duration-300">
                  {val.icon}
                </div>
                <h3 className="font-display text-lg font-bold text-on-surface group-hover:text-primary transition-colors duration-300">{val.title}</h3>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
