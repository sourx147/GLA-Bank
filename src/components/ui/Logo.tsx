import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ className, showText = true, size = 'md' }: LogoProps) {
  const sizes = { sm: 'h-7 w-7', md: 'h-9 w-9', lg: 'h-12 w-12' };
  const textSizes = { sm: 'text-base', md: 'text-xl', lg: 'text-2xl' };

  return (
    <div className={cn('inline-flex items-center gap-2.5', className)}>
      <div className={cn('relative grid place-items-center rounded-xl bg-[#102B43] shadow-sm', sizes[size])}>
        <svg viewBox="0 0 48 48" className="h-[78%] w-[78%]" fill="none" aria-hidden="true">
          <path d="M8 31.5 23.8 7 40 31.5 24 41 8 31.5Z" stroke="#EFC66E" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M15 28.5 24 15l9 13.5-9 5.4-9-5.4Z" fill="#20B6A8" />
          <path d="M24 15v18.9" stroke="#102B43" strokeWidth="2" />
        </svg>
      </div>
      {showText && (
        <span className={cn('flex flex-col leading-none', textSizes[size])}>
          <span className="font-extrabold tracking-[0.12em] text-[#102B43]">ORIKAI</span>
          <span className="mt-1 text-[0.43em] font-semibold tracking-[0.28em] text-[#087F79]">DIGITAL BANK</span>
        </span>
      )}
    </div>
  );
}
