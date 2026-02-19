import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

const SpendingCharts = ({ transactions, members }) => {
  if (transactions.length === 0) return null;

  // 1. Calculate Spending By Member
  const spendingByMember = {};
  members.forEach(m => spendingByMember[m.name] = 0);
  
  transactions.forEach(t => {
      // Don't include settlements in spending charts as they are transfers, not external spending
      if (!t.isSettlement) {
        if (spendingByMember[t.paidBy] !== undefined) {
             spendingByMember[t.paidBy] += t.amount;
        }
      }
  });

  const pieData = Object.keys(spendingByMember)
    .filter(name => spendingByMember[name] > 0)
    .map(name => ({
      name,
      value: parseFloat(spendingByMember[name].toFixed(2))
    }));

  // 2. Daily Spending Trend (Last 7 Days with data)
  // Group by date
  const spendingByDate = {};
  transactions.forEach(t => {
      if (!t.isSettlement) {
        const dateStr = new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
        spendingByDate[dateStr] = (spendingByDate[dateStr] || 0) + t.amount;
      }
  });
  
  const barData = Object.keys(spendingByDate)
    .slice(-7) // Last 7 unique days
    .map(date => ({
        date,
        amount: spendingByDate[date]
    }));

  const COLORS = ['#06b6d4', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#3b82f6'];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-zinc-900 border border-zinc-700 p-2 rounded shadow-lg text-white text-xs">
          <p className="font-bold mb-1 border-b border-zinc-800 pb-1">{label ? label : payload[0].name}</p>
          <p className="text-cyan-400 font-mono">${payload[0].value.toFixed(2)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
      {/* Pie Chart: Who Spent What */}
      <div className="card-3d bg-zinc-900/80 backdrop-blur-md rounded-2xl border border-zinc-800 shadow-xl p-5 flex flex-col items-center">
         <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest self-start mb-4">Sharing Ratio</h3>
         <div className="w-full h-64">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(0,0,0,0.5)" />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend iconType="circle" iconSize={8} formatter={(val) => <span className="text-zinc-400 text-xs ml-1">{val}</span>} />
                </PieChart>
             </ResponsiveContainer>
         </div>
      </div>

       {/* Bar Chart: Daily Trend */}
       <div className="card-3d bg-zinc-900/80 backdrop-blur-md rounded-2xl border border-zinc-800 shadow-xl p-5">
         <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-4">Daily Trend</h3>
         <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                    <XAxis 
                        dataKey="date" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: '#71717a', fontSize: 10}} 
                        dy={10}
                    />
                    <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: '#71717a', fontSize: 10}} 
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                    <Bar dataKey="amount" fill="#06b6d4" radius={[4, 4, 0, 0]} barSize={30} />
                </BarChart>
            </ResponsiveContainer>
         </div>
       </div>
    </div>
  );
};

export default SpendingCharts;
