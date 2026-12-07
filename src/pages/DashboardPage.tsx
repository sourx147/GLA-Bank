import { useMemo } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useBank } from '@/contexts/BankContext';
import Sidebar from '@/components/dashboard/Sidebar';
import AccountCard from '@/components/dashboard/AccountCard';
import TransactionList from '@/components/dashboard/TransactionList';
import TransferDialog from '@/components/dashboard/TransferDialog';
import { ArrowRightLeft, ArrowUpRight, Bell, CreditCard, ShieldCheck, Wallet, Clock, Globe2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const { user } = useAuth();
  const { accounts, transactions, loading, error } = useBank();
  const navigate = useNavigate();

  const totalBalance = useMemo(() => accounts.reduce((sum, account) => sum + account.balance, 0), [accounts]);
  const pendingTransactions = transactions.filter((t) => t.status === 'pending');
  const completedTransactions = transactions.filter((t) => t.status === 'approved');

  return (
    <div className="flex min-h-screen bg-[#F3F6F5] text-[#102C3A]">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-b border-slate-200 bg-white px-5 py-5 sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#147D75]">ORIKAI / PERSONAL SPACE</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">Welcome{user?.name ? `, ${user.name.split(' ')[0]}` : ' back'}</h1>
              <p className="mt-1 text-sm text-slate-500">Your demo overview, accounts and activity in one place.</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-amber-300 bg-amber-50 px-3 py-1 text-amber-800">DEMO ENVIRONMENT</Badge>
              <Button variant="outline" size="icon" aria-label="Notifications"><Bell className="h-4 w-4" /></Button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
          <motion.div className="mx-auto max-w-7xl space-y-7" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            {error && <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>}
            <section className="grid gap-5 xl:grid-cols-[1.55fr_0.85fr]">
              <Card className="relative overflow-hidden rounded-3xl border-0 bg-[#102C3A] text-white shadow-xl">
                <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10" />
                <div className="pointer-events-none absolute -right-5 -top-14 h-56 w-56 rounded-full border border-[#66D6C1]/20" />
                <CardHeader className="relative pb-2">
                  <CardDescription className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A5DCD1]">Total demo balance · Papua New Guinea Kina</CardDescription>
                  <CardTitle className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{formatCurrency(totalBalance)}</CardTitle>
                  <p className="pt-2 text-sm text-white/60">{accounts.length} account{accounts.length === 1 ? '' : 's'} connected to this demo profile</p>
                </CardHeader>
                <CardContent className="relative flex flex-wrap gap-3 pt-5">
                  <TransferDialog type="send" trigger={<Button disabled={accounts.length < 2} className="rounded-xl bg-[#66D6C1] text-[#102C3A] hover:bg-[#8BE2D1]"><ArrowRightLeft className="mr-2 h-4 w-4" /> Make a transfer</Button>} />
                  <Button variant="outline" onClick={() => navigate('/accounts')} className="rounded-xl border-white/25 bg-white/5 text-white hover:bg-white/10"><Wallet className="mr-2 h-4 w-4" /> View accounts</Button>
                </CardContent>
              </Card>

              <Card className="rounded-3xl border-slate-200/80 shadow-sm">
                <CardHeader>
                  <div className="flex items-center justify-between"><CardTitle className="text-base">Your demo snapshot</CardTitle><ShieldCheck className="h-5 w-5 text-[#147D75]" /></div>
                  <CardDescription>Live figures from this prototype environment.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between"><span className="text-sm text-slate-500">Available accounts</span><strong>{accounts.length}</strong></div>
                  <div className="h-px bg-slate-100" />
                  <div className="flex items-center justify-between"><span className="text-sm text-slate-500">Completed demo transfers</span><strong>{completedTransactions.length}</strong></div>
                  <div className="h-px bg-slate-100" />
                  <div className="flex items-center justify-between"><span className="text-sm text-slate-500">Pending requests</span><strong className="text-amber-600">{pendingTransactions.length}</strong></div>
                  <div className="rounded-xl bg-[#EAF4F1] p-3 text-xs leading-5 text-[#37665E]"><Globe2 className="mr-1 inline h-4 w-4" /> Built as a learning concept for Papua New Guinea and the Pacific.</div>
                </CardContent>
              </Card>
            </section>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <Card className="rounded-2xl border-slate-200/80 shadow-sm"><CardContent className="flex items-center gap-4 p-5"><div className="rounded-xl bg-[#E5F2EF] p-3 text-[#147D75]"><CreditCard className="h-5 w-5" /></div><div><p className="text-sm text-slate-500">My accounts</p><p className="text-2xl font-semibold">{accounts.length}</p></div></CardContent></Card>
              <Card className="rounded-2xl border-slate-200/80 shadow-sm"><CardContent className="flex items-center gap-4 p-5"><div className="rounded-xl bg-sky-50 p-3 text-sky-700"><ArrowUpRight className="h-5 w-5" /></div><div><p className="text-sm text-slate-500">Completed activity</p><p className="text-2xl font-semibold">{completedTransactions.length}</p></div></CardContent></Card>
              <Card className="rounded-2xl border-slate-200/80 shadow-sm"><CardContent className="flex items-center gap-4 p-5"><div className="rounded-xl bg-amber-50 p-3 text-amber-700"><Clock className="h-5 w-5" /></div><div><p className="text-sm text-slate-500">Awaiting review</p><p className="text-2xl font-semibold">{pendingTransactions.length}</p></div></CardContent></Card>
            </section>

            <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
              <Card className="rounded-2xl border-slate-200/80 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between"><div><CardTitle>My accounts</CardTitle><CardDescription>Balances shown in PGK (Kina).</CardDescription></div><Button variant="ghost" size="sm" onClick={() => navigate('/accounts')}>See all</Button></CardHeader>
                <CardContent className="space-y-3">
                  {loading ? <p className="py-6 text-center text-sm text-slate-400">Loading demo accounts…</p> : accounts.length ? accounts.slice(0, 4).map((account) => <div key={account.id || account._id} className="flex items-center justify-between rounded-xl border border-slate-100 p-4"><div><p className="font-medium">{account.name}</p><p className="mt-1 text-xs text-slate-400">{account.accountNumber}</p></div><p className="font-semibold">{formatCurrency(account.balance)}</p></div>) : <div className="rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center"><Wallet className="mx-auto h-7 w-7 text-slate-300" /><p className="mt-3 font-medium">No demo accounts yet</p><p className="mt-1 text-sm text-slate-500">Create an account in the Accounts section to populate this overview.</p><Button className="mt-4 bg-[#147D75] hover:bg-[#10665F]" onClick={() => navigate('/accounts')}>Explore accounts</Button></div>}
                </CardContent>
              </Card>
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">{accounts.slice(0, 2).map((account) => <AccountCard key={account.id || account._id} title={account.name} balance={account.balance} change={0} type={account.type} />)}</div>
                <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm"><CardContent className="flex items-center gap-3 p-5"><div className="rounded-xl bg-[#EAF4F1] p-3 text-[#147D75]"><ShieldCheck className="h-5 w-5" /></div><div><p className="font-medium">Prototype safety notice</p><p className="mt-1 text-xs leading-5 text-slate-500">Use test credentials and simulated information only. No real funds or regulated banking services are provided.</p></div></CardContent></Card>
              </div>
            </section>
            <TransactionList />
          </motion.div>
        </main>
      </div>
    </div>
  );
}
