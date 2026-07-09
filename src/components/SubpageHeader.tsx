import { motion } from 'motion/react';
import { ChevronRight, Home } from 'lucide-react';

interface SubpageHeaderProps {
  title: string;
  subtitle: string;
  category?: string;
}

export default function SubpageHeader({ title, subtitle, category }: SubpageHeaderProps) {
  return (
    <div className="relative overflow-hidden bg-surface-container-low border-b border-outline-variant pt-32 pb-16 md:pt-40 md:pb-24">
      {/* Decorative Warm Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-tertiary/5 rounded-full blur-2xl pointer-events-none translate-y-1/3 -translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Breadcrumbs */}
        <motion.nav 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-xs md:text-sm text-secondary font-accent mb-6"
        >
          <a href="#home" className="hover:text-primary transition-colors flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>홈</span>
          </a>
          <ChevronRight className="w-3 h-3 text-outline" />
          {category && (
            <>
              <span className="text-secondary/70">{category}</span>
              <ChevronRight className="w-3 h-3 text-outline" />
            </>
          )}
          <span className="text-primary font-semibold">{title}</span>
        </motion.nav>

        {/* Header Title */}
        <div className="max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-primary leading-tight"
          >
            {title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-base md:text-lg text-secondary mt-3 md:mt-4 leading-relaxed"
          >
            {subtitle}
          </motion.p>
        </div>
      </div>
    </div>
  );
}
