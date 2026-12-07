import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Eye, EyeOff, Lock, Mail, ArrowUpRight, ShieldCheck, Globe2 } from 'lucide-react';
import Logo from '@/components/ui/Logo';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const success = await login(email, password);
      if (!success) setError('We could not verify those details. Please try again.');
    } catch {
      setError('Something went wrong. Please try again in a moment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F3F6F5] p-3 sm:p-6 lg:p-10">
      <div className="mx-auto grid min-h-[calc(100vh-1.5rem)] max-w-7xl overflow-hidden rounded-[28px] bg-white shadow-[0_24px_80px_rgba(16,44,58,0.12)] lg:min-h-[calc(100vh-5rem)] lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-[#101010] p-7 text-white sm:p-10 lg:p-14">
          <div className="absolute -right-28 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-8 h-56 w-56 rounded-full border border-[#FF922E]/25" />
          <div className="absolute -bottom-36 -left-24 h-96 w-96 rounded-full bg-[#F07818]/30 blur-3xl" />
          <div className="relative z-10">
            <div className="inline-flex rounded-2xl bg-white p-2.5"><Logo size="md" /></div>
          </div>
          <div className="relative z-10 max-w-xl py-10 lg:py-0">
            <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#FF922E]"><span className="h-px w-8 bg-[#FF922E]" /> A new perspective on money</p>
            <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">Your world.<br /><span className="text-[#FF922E]">Your possibilities.</span></h1>
            <p className="mt-6 max-w-md text-base leading-7 text-white/70">Une expérience numérique conçue autour des ambitions et des connexions du Pacifique.</p>
          </div>
          <div className="relative z-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-xs text-white/60">
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#FF922E]" /> Security-minded design</span>
            <span className="flex items-center gap-2"><Globe2 className="h-4 w-4 text-[#FF922E]" /> Pacific-inspired</span>
          </div>
        </section>

        <section className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-16">
          <div className="w-full max-w-md">
            <div className="mb-10 lg:hidden"><Logo size="md" /></div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#F07818]">Bienvenue</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#101010] sm:text-4xl">Connexion à ORIKAI</h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">Connectez-vous à votre espace ORIKAI.</p>

            <form onSubmit={handleSubmit} className="mt-9 space-y-5">
              {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-[#243E48]">Adresse e-mail</Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input id="email" type="email" autoComplete="email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 rounded-xl border-slate-200 bg-slate-50 pl-11 focus-visible:ring-[#F07818]" required />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between"><Label htmlFor="password" className="text-sm font-medium text-[#243E48]">Mot de passe</Label><a href="/forgot-password" className="text-xs font-semibold text-[#F07818] hover:underline">Mot de passe oublié ?</a></div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input id="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Saisissez votre mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 rounded-xl border-slate-200 bg-slate-50 pl-11 pr-12 focus-visible:ring-[#F07818]" required />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#F07818]">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
                </div>
              </div>
              <Button type="submit" disabled={loading} className="h-12 w-full rounded-xl bg-[#F07818] text-sm font-semibold text-white shadow-lg shadow-[#F07818]/20 hover:bg-[#D9630C]">
                {loading ? 'Signing in…' : <>Se connecter <ArrowUpRight className="ml-2 h-4 w-4" /></>}
              </Button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500">Vous découvrez ORIKAI ? <a href="/register" className="font-semibold text-[#F07818] hover:underline">Devenir client</a></p>
            <div className="mt-10 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-900">
              <strong>Information importante.</strong> ORIKAI est une interface logicielle en développement et ne constitue pas une banque agréée. N’utilisez pas d’identifiants bancaires réels ni de fonds réels.
            </div>
          </div>
        </section>
      </div>
      <p className="mx-auto mt-5 max-w-7xl text-center text-[11px] tracking-wide text-slate-400">ORIKAI · SERVICES NUMÉRIQUES</p>
    </main>
  );
}
