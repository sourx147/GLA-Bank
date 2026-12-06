import { motion } from 'framer-motion';
import { ArrowUpRight, Globe2, ShieldCheck, Smartphone, Sparkles, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Logo from '@/components/ui/Logo';

const features = [
  { icon: ShieldCheck, title: 'Designed with care', text: 'A clean, security-minded interface for exploring modern digital finance.' },
  { icon: Smartphone, title: 'Made for everyday life', text: 'A responsive experience across desktop, tablet and mobile screens.' },
  { icon: Globe2, title: 'Connected by the Pacific', text: 'A concept inspired by the people, places and possibilities of the Pacific region.' },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F4F7F6] text-[#102C3A]">
      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Logo size="md" />
        <div className="flex items-center gap-3">
          <Link to="/login" className="hidden text-sm font-semibold text-[#34515A] hover:text-[#147D75] sm:block">Sign in</Link>
          <Link to="/register"><Button className="rounded-full bg-[#147D75] px-5 hover:bg-[#10665F]">Get started <ArrowUpRight className="ml-2 h-4 w-4" /></Button></Link>
        </div>
      </nav>

      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-20">
        <div className="absolute -left-48 top-0 h-96 w-96 rounded-full bg-[#BFE7DD]/50 blur-3xl" />
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#C8E3DC] bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#147D75]"><Sparkles className="h-4 w-4" /> A Pacific-inspired digital concept</div>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">Move forward with a <span className="text-[#147D75]">clearer</span> view.</h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">Discover ORIKAI, a digital banking experience concept inspired by the ambition and connections of Papua New Guinea and the wider Pacific.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/register"><Button size="lg" className="h-13 rounded-full bg-[#147D75] px-7 text-base hover:bg-[#10665F]">Explore the demo <ArrowUpRight className="ml-2 h-5 w-5" /></Button></Link>
            <Link to="/login"><Button size="lg" variant="outline" className="h-13 rounded-full border-slate-300 bg-white px-7 text-base text-[#102C3A] hover:bg-slate-50">I already have an account</Button></Link>
          </div>
          <p className="mt-6 text-xs text-slate-400">A software-learning prototype. No real accounts or funds.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-5 rounded-[36px] bg-gradient-to-br from-[#BFE7DD] via-[#E9F2ED] to-[#F2D9A5] opacity-70 blur-2xl" />
          <div className="relative overflow-hidden rounded-[30px] bg-[#102C3A] p-7 text-white shadow-[0_30px_90px_rgba(16,44,58,0.22)] sm:p-9">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-[#66D6C1]/30" />
            <div className="relative flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9BDDD0]">ORIKAI / DEMO</span><Compass className="h-5 w-5 text-[#F2C879]" /></div>
            <div className="relative mt-14">
              <p className="text-sm text-white/55">A connected Pacific</p>
              <h2 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">One region.<br />Endless possibilities.</h2>
              <div className="mt-9 h-px bg-white/15" />
              <div className="mt-6 grid grid-cols-3 gap-3">
                {['PNG', 'FIJI', 'PACIFIC'].map((place) => <div key={place} className="rounded-xl border border-white/10 bg-white/5 px-3 py-4 text-center text-[10px] font-semibold tracking-[0.16em] text-[#BFE7DD]">{place}</div>)}
              </div>
            </div>
            <div className="relative mt-10 flex items-center justify-between text-xs text-white/45"><span>Digital experience concept</span><span className="text-[#F2C879]">●●●</span></div>
          </div>
        </motion.div>
      </section>

      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 max-w-xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#147D75]">The ORIKAI approach</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Digital finance, thoughtfully imagined.</h2></div>
          <div className="grid gap-5 md:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => <div key={title} className="rounded-2xl border border-slate-100 bg-[#F8FAF9] p-7"><div className="mb-6 grid h-11 w-11 place-items-center rounded-xl bg-[#DDF1EB] text-[#147D75]"><Icon className="h-5 w-5" /></div><h3 className="text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-500">{text}</p></div>)}
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8"><Logo size="sm" /><span>ORIKAI DIGITAL BANK · Educational software prototype · Not a licensed financial institution</span></footer>
    </main>
  );
}
