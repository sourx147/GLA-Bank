import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedNumber from '@/components/ui/AnimatedNumber';

interface AccountCardProps {
  title: string;
  balance: number;
  change: number;
  type: 'checking' | 'savings' | 'credit';
}

export default function AccountCard({ title, balance, change, type }: AccountCardProps) {
  const isPositive = change >= 0;
  const accents = {
    checking: 'from-[#102C3A] to-[#147D75]',
    savings: 'from-[#147D75] to-[#66BFAE]',
    credit: 'from-[#344E61] to-[#8D9FA7]',
  };

  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Card className="overflow-hidden rounded-2xl border-slate-200/80 shadow-sm transition-shadow hover:shadow-lg">
        <div className={`h-1.5 bg-gradient-to-r ${accents[type]}`} />
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-slate-500">{title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <AnimatedNumber value={balance} prefix="K " decimals={2} />
          <div className="flex items-center justify-between">
            <div className={`flex items-center gap-1 text-xs font-semibold ${isPositive ? 'text-[#147D75]' : 'text-rose-600'}`}>
              {isPositive ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
              {Math.abs(change)}% <span className="font-normal text-slate-400">demo trend</span>
            </div>
            <TrendingUp className="h-4 w-4 text-slate-300" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
