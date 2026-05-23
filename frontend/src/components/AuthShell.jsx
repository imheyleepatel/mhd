import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
export default function AuthShell({ title, quote, children, footer }) {
  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:flex flex-col justify-between p-12 bg-gradient-to-br from-mint-100 via-cream to-aqua-100">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-mint-400 to-aqua-400" />
          <span className="font-semibold">My Health Diary</span>
        </Link>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }}>
          <h2 className="text-3xl font-semibold text-mint-700 leading-snug max-w-sm">
            {quote || 'Care that feels human. Small progress matters.'}
          </h2>
          <p className="mt-3 text-mint-700/70 max-w-sm">A calm space to track dialysis, medication and how you feel — at your own pace.</p>
        </motion.div>
        <div className="text-xs text-mint-700/60">Take it slow and breathe.</div>
      </div>
      <div className="p-6 md:p-12 flex items-center">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md mx-auto">
          <h1 className="text-2xl font-semibold mb-1">{title}</h1>
          {children}
          {footer && <div className="mt-5 text-sm text-gray-500">{footer}</div>}
        </motion.div>
      </div>
    </div>
  );
}
