import React from 'react';

const Transactions = ({ transactions }) => {
  return (
    <div className="card-3d bg-zinc-900/80 backdrop-blur-md rounded-2xl shadow-2xl border border-zinc-800 overflow-hidden">
      <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-black/40">
        <h2 className="text-lg font-bold text-white tracking-wide">Live Feed</h2>
        <div className="flex gap-2">
             <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
             <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse delay-75"></span>
             <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse delay-150"></span>
        </div>
      </div>
      
      {transactions.length === 0 ? (
        <div className="text-center py-16">
            <div className="text-6xl mb-4 opacity-20">📜</div>
            <p className="text-zinc-500 font-medium">No activity recorded yet.</p>
            <p className="text-zinc-600 text-xs mt-1">Add an expense to start the feed.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
            <table className="min-w-full">
                <thead className="bg-zinc-900/50">
                    <tr>
                        <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-zinc-500 uppercase tracking-wider">Date</th>
                        <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-zinc-500 uppercase tracking-wider">Details</th>
                        <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-zinc-500 uppercase tracking-wider">Payer</th>
                        <th scope="col" className="px-6 py-4 text-right text-xs font-bold text-zinc-500 uppercase tracking-wider">Amount</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800 font-mono">
                    {transactions.map((t, idx) => (
                        <tr key={t.id} className="hover:bg-zinc-800/50 transition-colors group">
                            <td className="px-6 py-4 whitespace-nowrap text-xs text-zinc-500 group-hover:text-zinc-400">
                                {new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-200 group-hover:text-white">
                                {t.description}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold bg-zinc-800 text-zinc-300 border border-zinc-700 group-hover:border-cyan-500/30 group-hover:text-cyan-400 transition-colors">
                                    {t.paidBy}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right">
                                <span className="text-sm font-bold text-white bg-gradient-to-r from-transparent to-zinc-800 px-3 py-1 rounded-md border border-transparent group-hover:border-zinc-700">
                                   ${t.amount.toFixed(2)}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      )}
    </div>
  );
};

export default Transactions;
