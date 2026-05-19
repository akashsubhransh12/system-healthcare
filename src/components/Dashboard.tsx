import { Activity, Users, FileCheck, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

export default function Dashboard() {
  const stats = [
    { label: 'Total Patients', value: '1,280', icon: Users, color: 'text-blue-400' },
    { label: 'AI Analyzed', value: '3,420', icon: FileCheck, color: 'text-green-400' },
    { label: 'Critical Cases', value: '12', icon: ShieldAlert, color: 'text-red-400' },
    { label: 'System Uptime', value: '99.9%', icon: Activity, color: 'text-indigo-400' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-400 shadow-sm transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 rounded-lg bg-blue-50">
                <stat.icon className={stat.color.replace('400', '600')} size={20} />
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Live Suite</span>
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
          <div className="text-sm text-slate-500">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  );
}
