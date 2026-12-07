import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X, ShieldCheck, Globe2, Smartphone, CreditCard, Landmark, Wallet, Headphones, LockKeyhole, ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Logo from '@/components/ui/Logo';

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Banking', children: [{ label: 'Everyday banking', href: '#banking' }, { label: 'Cards', href: '#cards' }, { label: 'Digital access', href: '#digital' }] },
  { label: 'Financing', children: [{ label: 'Personal financing', href: '#financing' }, { label: 'How it works', href: '#how-it-works' }] },
  { label: 'About ORIKAI', children: [{ label: 'Our approach', href: '#about' }, { label: 'Banking partners', href: '#network' }] },
  { label: 'Support', href: '#support' },
];

const products = [
  { icon: Wallet, title: 'Everyday banking', text: 'A clear, convenient digital experience for managing everyday money.' },
  { icon: CreditCard, title: 'Payment cards', text: 'Explore card services and practical ways to manage payments.' },
  { icon: Landmark, title: 'Personal financing', text: 'Discover financing information, eligibility and repayment principles.' },
];

const bankingPartners = [
  { name: 'BSP', fullName: 'BSP Financial Group Limited', mark: 'BSP' },
  { name: 'KINA BANK', fullName: 'Kina Bank', mark: 'KINA' },
  { name: 'ANZ', fullName: 'ANZ Papua New Guinea', mark: 'ANZ' },
  { name: 'WESTPAC', fullName: 'Westpac Bank (PNG) Limited', mark: 'WESTPAC' },
  { name: 'TISA BANK', fullName: 'TISA Bank Limited', mark: 'TISA' },
];

const pngSlides = [
  { image: 'https://papuanewguinea.travel/wp-content/uploads/2023/10/DJI_0139_0-688x332.webp', eyebrow: 'PORT MORESBY · NATIONAL CAPITAL', title: 'A connected future for Papua New Guinea', copy: 'Banking experiences shaped around the people, enterprise and opportunities of PNG.' },
  { image: 'https://papuanewguinea.travel/wp-content/uploads/2023/10/mast-banner-new-ireland-688x332.webp', eyebrow: 'NEW IRELAND · ISLAND REGION', title: 'Closer to the opportunities that matter', copy: 'A Pacific perspective, built around connection, progress and possibility.' },
  { image: 'https://papuanewguinea.travel/wp-content/uploads/2023/10/png_hagen_culture-688x332.webp', eyebrow: 'WESTERN HIGHLANDS · CULTURE', title: 'Rooted in the strength of our communities', copy: 'Recognising the people, traditions and ambitions that make Papua New Guinea unique.' },
  { image: 'https://papuanewguinea.travel/wp-content/uploads/2023/10/westnewbritain_kimbebay_diving_1-688x332.webp', eyebrow: 'WEST NEW BRITAIN · ISLANDS', title: 'One region. A world of possibility.', copy: 'Connecting local ambition with a wider Pacific outlook.' },
];

export default function LandingPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % pngSlides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);

  const changeSlide = (direction: number) => {
    setActiveSlide((current) => (current + direction + pngSlides.length) % pngSlides.length);
  };

  return (
    <main className="min-h-screen bg-white text-[#1c2936]">
      <div className="bg-[#102b43] text-white">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-2 px-5 py-2 text-[11px] tracking-wide sm:px-8">
          <span>ORIKAI DIGITAL BANK · PAPUA NEW GUINEA</span>
          <div className="flex items-center gap-4 text-white/80"><a href="#support" className="hover:text-white">Contact</a><span>English</span><Link to="/login" className="hover:text-white">Online banking <ArrowUpRight className="ml-1 inline h-3 w-3" /></Link></div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-4 sm:px-8">
          <Link to="/" aria-label="ORIKAI home"><Logo size="md" /></Link>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {navigation.map((item) => item.children ? (
              <div key={item.label} className="relative" onMouseEnter={() => setOpenMenu(item.label)} onMouseLeave={() => setOpenMenu(null)}>
                <button onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)} className="flex items-center gap-1 py-3 text-[13px] font-semibold text-[#344454] hover:text-[#087f79]">{item.label}<ChevronDown className="h-3.5 w-3.5" /></button>
                {openMenu === item.label && <div className="absolute left-0 top-full min-w-56 border-t-2 border-[#d5a342] bg-white py-2 shadow-xl">{item.children.map((child) => <a key={child.href} href={child.href} onClick={() => setOpenMenu(null)} className="block px-5 py-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-[#087f79]">{child.label}</a>)}</div>}
              </div>
            ) : <a key={item.label} href={item.href} className="py-3 text-[13px] font-semibold text-[#344454] hover:text-[#087f79]">{item.label}</a>)}
          </nav>
          <div className="hidden items-center gap-4 lg:flex">
            <Link to="/login" className="text-[13px] font-semibold text-[#344454] hover:text-[#087f79]">Sign in</Link>
            <Link to="/register"><Button className="rounded-sm bg-[#087f79] px-5 text-sm hover:bg-[#066963]">Open an account <ArrowUpRight className="ml-2 h-4 w-4" /></Button></Link>
          </div>
          <button className="rounded-md p-2 text-[#102b43] lg:hidden" aria-label="Toggle menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button>
        </div>
        {mobileOpen && <div className="border-t border-slate-200 bg-white px-5 py-4 lg:hidden">{navigation.map((item) => <div key={item.label} className="border-b border-slate-100 py-2">{item.children ? <><button className="flex w-full items-center justify-between py-2 text-left text-sm font-semibold" onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}>{item.label}<ChevronDown className="h-4 w-4" /></button>{openMenu === item.label && item.children.map((child) => <a key={child.href} href={child.href} onClick={() => setMobileOpen(false)} className="block py-2 pl-4 text-sm text-slate-500">{child.label}</a>)}</> : <a href={item.href} onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold">{item.label}</a>}</div>)}<Link to="/login" className="mt-4 block py-2 text-sm font-semibold text-[#087f79]">Sign in</Link></div>}
      </header>

      <section id="home" className="relative isolate min-h-[640px] overflow-hidden bg-[#102b43]">
        {pngSlides.map((slide, index) => <div key={slide.image} aria-hidden={index !== activeSlide} className={`absolute inset-0 -z-10 bg-cover bg-center transition-opacity duration-1000 ${index === activeSlide ? 'opacity-100' : 'opacity-0'}`} style={{ backgroundImage: `linear-gradient(90deg,rgba(7,28,45,.94) 0%,rgba(7,28,45,.78) 48%,rgba(7,28,45,.20) 100%),url("${slide.image}")` }} />)}
        <div className="mx-auto grid min-h-[640px] max-w-[1240px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.08fr_.92fr]">
          <div className="max-w-2xl text-white">
            <p className="mb-6 text-xs font-bold uppercase tracking-[.24em] text-[#efc66e]">{pngSlides[activeSlide].eyebrow}</p>
            <h1 className="font-serif text-5xl font-medium leading-[1.08] tracking-tight sm:text-6xl lg:text-[68px]">{pngSlides[activeSlide].title}</h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/85 sm:text-lg">{pngSlides[activeSlide].copy}</p>
            <div className="mt-9 flex flex-wrap gap-3"><a href="#banking"><Button className="h-12 rounded-sm bg-[#d5a342] px-7 font-semibold text-[#102b43] hover:bg-[#e7b958]">Explore our services <ArrowRight className="ml-2 h-4 w-4" /></Button></a><Link to="/login"><Button variant="outline" className="h-12 rounded-sm border-white/60 bg-transparent px-7 text-white hover:bg-white/10">Online banking</Button></Link></div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-xs text-white/75"><span><ShieldCheck className="mr-2 inline h-4 w-4 text-[#efc66e]"/>Security-minded banking</span><span><Globe2 className="mr-2 inline h-4 w-4 text-[#efc66e]"/>A Papua New Guinea perspective</span></div>
          </div>
          <div className="hidden lg:block">
            <div className="ml-auto max-w-[390px] border border-white/30 bg-[#102b43]/65 p-8 shadow-2xl backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#efc66e]">ORIKAI financing</p>
              <p className="mt-6 font-serif text-6xl text-white">2<span className="text-[#efc66e]">%</span></p>
              <p className="mt-2 text-lg font-medium text-white">Indicative interest rate</p>
              <p className="mt-4 border-t border-white/20 pt-4 text-sm leading-6 text-white/75">Review the applicable rate period, fees, eligibility and repayment conditions in the relevant product terms.</p>
              <a href="#financing" className="mt-7 inline-flex items-center text-sm font-semibold text-[#efc66e] hover:text-white">Discover financing <ArrowRight className="ml-2 h-4 w-4"/></a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-7 left-0 right-0 mx-auto flex max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-2">{pngSlides.map((slide,index)=><button key={slide.image} aria-label={`Show slide ${index+1}`} onClick={()=>setActiveSlide(index)} className={`h-1.5 rounded-full transition-all ${activeSlide===index?'w-10 bg-[#efc66e]':'w-5 bg-white/50 hover:bg-white'}`}/>)}</div>
          <div className="flex gap-2"><button aria-label="Previous slide" onClick={()=>changeSlide(-1)} className="grid h-10 w-10 place-items-center border border-white/50 text-white hover:bg-white/15"><ChevronLeft className="h-5 w-5"/></button><button aria-label="Next slide" onClick={()=>changeSlide(1)} className="grid h-10 w-10 place-items-center border border-white/50 text-white hover:bg-white/15"><ChevronRight className="h-5 w-5"/></button></div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-[#f5f7f8]">
        <div className="mx-auto grid max-w-[1240px] gap-6 px-5 py-8 sm:px-8 md:grid-cols-3">
          {[['01','A clear experience','Simple information and intuitive digital journeys.'],['02','A Pacific perspective','Designed with PNG and the wider region in mind.'],['03','Transparent information','Understand terms and conditions before making decisions.']].map(([n,t,d]) => <div key={n} className="flex gap-4"><span className="font-serif text-3xl text-[#c6a45e]">{n}</span><div><h3 className="text-sm font-bold text-[#17364e]">{t}</h3><p className="mt-1 text-sm leading-6 text-slate-500">{d}</p></div></div>)}
        </div>
      </section>

      <section id="banking" className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#087f79]">Our services</p><h2 className="mt-4 font-serif text-4xl leading-tight text-[#17364e] sm:text-5xl">Financial services for a changing world.</h2><p className="mt-5 text-base leading-7 text-slate-500">Explore the ORIKAI digital experience and learn more about the services being developed for individuals and businesses.</p></div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">{products.map(({icon:Icon,title,text}) => <article key={title} className="group border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:border-[#c6a45e] hover:shadow-xl"><div className="flex h-12 w-12 items-center justify-center bg-[#edf5f3] text-[#087f79]"><Icon className="h-6 w-6"/></div><h3 className="mt-7 font-serif text-2xl text-[#17364e]">{title}</h3><p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-500">{text}</p><a href="#support" className="mt-7 inline-flex items-center text-sm font-bold text-[#087f79]">Learn more <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1"/></a></article>)}</div>
      </section>

      <section id="cards" className="bg-[#edf3f2]">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-24">
          <div className="relative min-h-[330px] overflow-hidden bg-[url('https://papuanewguinea.travel/wp-content/uploads/2023/10/png_provinces_milnebay1-688x332.webp')] bg-cover bg-center"><div className="absolute inset-0 bg-[#102b43]/20"/></div>
          <div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#087f79]">Cards & payments</p><h2 className="mt-4 font-serif text-4xl leading-tight text-[#17364e]">Payments designed around everyday life.</h2><p className="mt-5 text-base leading-7 text-slate-600">Find clear information about payment options, card services and digital payment experiences. Product availability, fees and eligibility will be published with the applicable terms.</p><a href="#support" className="mt-8 inline-flex items-center border-b border-[#c6a45e] pb-2 text-sm font-bold text-[#17364e]">Explore payment services <ArrowRight className="ml-3 h-4 w-4"/></a></div>
        </div>
      </section>

      <section id="financing" className="bg-[#102b43] text-white">
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_auto] lg:py-24">
          <div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#e4c681]">Financing</p><h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">A clear path starts with clear information.</h2><p className="mt-5 max-w-2xl text-base leading-7 text-white/70">ORIKAI displays an indicative rate of 2%. The final applicable rate, whether annual or otherwise, fees, repayment schedule and eligibility must be confirmed in the official product terms before any offer is made.</p><a href="#how-it-works" className="mt-8 inline-flex items-center text-sm font-bold text-[#e4c681]">Understand the process <ArrowRight className="ml-2 h-4 w-4"/></a></div>
          <div className="border border-white/20 bg-white/5 p-9 text-center"><p className="text-xs uppercase tracking-[.2em] text-white/60">Indicative rate</p><p className="mt-3 font-serif text-7xl text-[#e4c681]">2%</p><p className="mt-2 text-sm text-white/65">Subject to product terms</p></div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8">
        <div className="text-center"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#087f79]">Your journey</p><h2 className="mt-4 font-serif text-4xl text-[#17364e]">A straightforward experience.</h2></div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">{[['01','Explore','Review the available information and product terms.'],['02','Understand','Check eligibility, rates, fees and repayment obligations.'],['03','Connect','Contact the ORIKAI team for verified information and next steps.']].map(([n,t,d])=><div key={n} className="border-t-2 border-[#c6a45e] pt-6"><p className="font-serif text-4xl text-[#c6a45e]">{n}</p><h3 className="mt-4 text-lg font-bold text-[#17364e]">{t}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{d}</p></div>)}</div>
      </section>

      <section id="about" className="bg-[#f5f7f8]">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2">
          <div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#087f79]">About ORIKAI</p><h2 className="mt-4 font-serif text-4xl leading-tight text-[#17364e]">Rooted in the Pacific. Looking ahead.</h2><p className="mt-5 text-base leading-7 text-slate-600">ORIKAI is focused on making financial services and digital banking easier to access across Papua New Guinea and the Pacific.</p><ul className="mt-7 space-y-3 text-sm text-slate-600">{['Clear product information','A responsive digital experience','Respect for customer privacy'].map(x=><li key={x}><CheckCircle2 className="mr-2 inline h-4 w-4 text-[#087f79]"/>{x}</li>)}</ul></div>
          <div className="min-h-[340px] bg-[url('https://papuanewguinea.travel/wp-content/uploads/2023/10/png_sepoe_gulf-province_lkirakar-688x332.webp')] bg-cover bg-center"/>
        </div>
      </section>

      <section id="network" className="bg-[#f3f6f6]">
        <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-3xl text-center"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#087f79]">Our banking network</p><h2 className="mt-4 font-serif text-4xl leading-tight text-[#17364e] sm:text-5xl">Strong relationships. Shared progress.</h2><p className="mt-5 text-sm leading-7 text-slate-600">ORIKAI is proud to work alongside established banking institutions in Papua New Guinea.</p></div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{bankingPartners.map((partner,index)=><div key={partner.name} className="flex min-h-[150px] flex-col items-center justify-center border border-slate-200 bg-white px-5 py-7 text-center shadow-sm transition hover:-translate-y-1 hover:border-[#d5a342] hover:shadow-lg"><span className={`font-sans text-2xl font-black tracking-tight ${index===2?'text-[#0876c9]':index===3?'text-[#d51f35]':index===1?'text-[#087f79]':'text-[#17364e]'}`}>{partner.mark}</span><span className="mt-3 text-xs font-semibold leading-5 text-slate-600">{partner.fullName}</span></div>)}</div>
          <p className="mt-6 text-center text-[11px] leading-5 text-slate-400">Partner names are displayed for identification. Each institution retains ownership of its respective name and trademark.</p>
        </div>
      </section>

      <section id="digital" className="bg-[#edf3f2]">
        <div className="mx-auto grid max-w-[1240px] items-center gap-8 px-5 py-16 sm:px-8 md:grid-cols-[1fr_auto]">
          <div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#087f79]">Digital access</p><h2 className="mt-3 font-serif text-3xl text-[#17364e]">Your digital journey starts here.</h2><p className="mt-3 text-sm leading-6 text-slate-500">Access the current ORIKAI account interface or explore registration.</p></div>
          <div className="flex flex-wrap gap-3"><Link to="/login"><Button className="rounded-sm bg-[#087f79] px-6">Sign in</Button></Link><Link to="/register"><Button variant="outline" className="rounded-sm border-[#17364e] text-[#17364e]">Get started</Button></Link></div>
        </div>
      </section>

      <section id="support" className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8">
        <div className="grid gap-8 md:grid-cols-3"><div><Headphones className="h-7 w-7 text-[#087f79]"/><h3 className="mt-4 font-serif text-xl text-[#17364e]">Customer support</h3><p className="mt-2 text-sm leading-6 text-slate-500">Contact details and service hours will be published once confirmed.</p></div><div><LockKeyhole className="h-7 w-7 text-[#087f79]"/><h3 className="mt-4 font-serif text-xl text-[#17364e]">Security & privacy</h3><p className="mt-2 text-sm leading-6 text-slate-500">Read how information is handled and how to stay safe online.</p><Link to="/legal/privacy" className="mt-3 inline-block text-sm font-bold text-[#087f79]">Privacy policy</Link></div><div><Smartphone className="h-7 w-7 text-[#087f79]"/><h3 className="mt-4 font-serif text-xl text-[#17364e]">Online access</h3><p className="mt-2 text-sm leading-6 text-slate-500">Visit the ORIKAI online account interface.</p><Link to="/login" className="mt-3 inline-block text-sm font-bold text-[#087f79]">Sign in <ArrowUpRight className="inline h-3 w-3"/></Link></div></div>
      </section>

      <footer className="bg-[#0b2236] text-white">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div><Logo size="md"/><p className="mt-5 max-w-xs text-sm leading-7 text-white/60">ORIKAI DIGITAL BANK<br/>Digital banking for Papua New Guinea and the Pacific.</p></div>
          <div><h3 className="text-sm font-bold text-[#e4c681]">Banking</h3><ul className="mt-5 space-y-3 text-sm text-white/65"><li><a href="#banking" className="hover:text-white">Our services</a></li><li><a href="#cards" className="hover:text-white">Cards & payments</a></li><li><a href="#financing" className="hover:text-white">Financing</a></li><li><Link to="/login" className="hover:text-white">Online banking</Link></li></ul></div>
          <div><h3 className="text-sm font-bold text-[#e4c681]">About ORIKAI</h3><ul className="mt-5 space-y-3 text-sm text-white/65"><li><a href="#about" className="hover:text-white">Who we are</a></li><li><a href="#network" className="hover:text-white">PNG banking landscape</a></li><li><a href="#support" className="hover:text-white">Contact & support</a></li></ul></div>
          <div><h3 className="text-sm font-bold text-[#e4c681]">Legal information</h3><ul className="mt-5 space-y-3 text-sm text-white/65"><li><Link to="/legal/terms" className="hover:text-white">Terms of use</Link></li><li><Link to="/legal/privacy" className="hover:text-white">Privacy policy</Link></li><li><Link to="/legal/cookies" className="hover:text-white">Cookie policy</Link></li><li><Link to="/legal/security" className="hover:text-white">Security & fraud</Link></li><li><Link to="/legal/disclaimer" className="hover:text-white">Important information</Link></li></ul></div>
        </div>
        <div className="border-t border-white/10"><div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-5 py-6 text-xs leading-6 text-white/45 sm:px-8 md:flex-row md:items-center md:justify-between"><span>© {new Date().getFullYear()} ORIKAI DIGITAL BANK. All rights reserved.</span><span>All financial services are subject to applicable laws, authorisations and product terms.</span></div></div><div className="mx-auto max-w-[1240px] px-5 pb-5 text-[10px] leading-5 text-white/35 sm:px-8">Selected Papua New Guinea destination photography: Papua New Guinea Tourism Promotion Authority. Image-use permissions should be confirmed before public launch.</div>
      </footer>
    </main>
  );
}
