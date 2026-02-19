import React, { useState } from 'react';
import axios from 'axios';

const Dashboard = ({ debts, members, transactions, refreshData }) => {
    const [filterMember, setFilterMember] = useState('');
    const [settlingId, setSettlingId] = useState(null);

    const filteredDebts = filterMember
        ? debts.filter(d => d.from === filterMember || d.to === filterMember)
        : debts;

    const totalTransactionValue = transactions.reduce((acc, curr) => acc + curr.amount, 0);

    const handleSettle = async (debt) => {
        try {
            setSettlingId(`${debt.from}-${debt.to}`);
            await axios.post('/api/settle', {
                from: debt.from,
                to: debt.to,
                amount: debt.amount
            });
            await refreshData();
        } catch (err) {
            alert("Error settling debt: " + err.message);
        } finally {
            setSettlingId(null);
        }
    };

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-1000">
                 {/* Stat Card 3D */}
                 <div className="card-3d relative bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-800 overflow-hidden group">
                    {/* Animated Gradient Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-purple-600/20 to-pink-600/20 opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-purple-500/30 blur-3xl rounded-full"></div>
                    
                    <div className="relative p-6 h-full flex flex-col justify-center">
                        <p className="text-zinc-400 text-sm font-medium mb-1 uppercase tracking-widest">Total Spending</p>
                        <h3 className="text-4xl font-black text-white tracking-tight drop-shadow-lg">
                            ${totalTransactionValue.toFixed(2)}
                        </h3>
                        <div className="mt-4 flex items-center gap-2">
                            <span className="flex items-center text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                                <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                                Active
                            </span>
                            <span className="text-xs text-zinc-500">Lifetime group expenses</span>
                        </div>
                    </div>
                </div>

                 {/* Filter 3D */}
                 <div className="card-3d bg-zinc-900 rounded-2xl shadow-xl border border-zinc-800 p-6 flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-bl-full blur-xl"></div>
                    
                    <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Filter Perspective</label>
                    <div className="relative">
                        <select 
                            value={filterMember} 
                            onChange={(e) => setFilterMember(e.target.value)}
                            className="block w-full pl-4 pr-10 py-3 bg-black border border-zinc-700 text-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 appearance-none shadow-inner"
                        >
                            <option value="">Show All Debts</option>
                            {members.map(m => (
                                <option key={m.id} value={m.name} className="bg-zinc-800">{m.name}'s Debts</option>
                            ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-cyan-500">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card-3d bg-zinc-900/80 backdrop-blur-md rounded-2xl shadow-2xl border border-zinc-800 overflow-hidden">
                <div className="p-5 border-b border-zinc-800 flex justify-between items-center bg-black/40">
                    <h2 className="text-lg font-bold text-white tracking-wide">Settlement Matrix</h2>
                    <span className="text-xs bg-zinc-800 border border-zinc-700 text-zinc-400 px-3 py-1 rounded-full shadow-sm">
                        {filteredDebts.length} Pending
                    </span>
                </div>

                <div className="p-2">
                    {filteredDebts.length === 0 ? (
                        <div className="text-center py-12 px-4">
                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-4 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                                <svg className="h-10 w-10 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-medium text-white">All Clear!</h3>
                            <p className="mt-2 text-sm text-zinc-500 max-w-xs mx-auto">No money is owed between these members. Time to spend more?</p>
                        </div>
                    ) : (
                        <div className="space-y-2 p-2" >
                            {filteredDebts.map((debt, index) => (
                                <div key={index} className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-zinc-800/30 border border-transparent hover:border-zinc-700 hover:bg-zinc-800 transition-all duration-300 hover:translate-x-1">
                                    <div className="flex items-center gap-4 mb-3 sm:mb-0">
                                        <div className="relative">
                                            {/* Connecting Line */}
                                            <div className="absolute top-1/2 left-8 w-10 h-0.5 bg-zinc-700 -z-10"></div>
                                            
                                            <div className="flex items-center gap-6">
                                                <div className="flex flex-col items-center gap-1">
                                                    <div className="w-10 h-10 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center text-sm font-bold border border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]">
                                                        {debt.from.charAt(0).toUpperCase()}
                                                    </div>
                                                </div>
                                                
                                                <div className="w-6 h-6 rounded-full bg-zinc-800 border border-zinc-600 flex items-center justify-center z-10">
                                                    <svg className="w-3 h-3 text-zinc-400 transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                    </svg>
                                                </div>

                                                <div className="flex flex-col items-center gap-1">
                                                     <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-sm font-bold border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                                                        {debt.to.charAt(0).toUpperCase()}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="text-sm">
                                            <div className="flex items-baseline gap-2">
                                                <span className="font-bold text-zinc-200">{debt.from}</span>
                                                <span className="text-xs text-zinc-500 uppercase tracking-widest font-semibold">pays</span>
                                                <span className="font-bold text-zinc-200">{debt.to}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Side */}
                                    <div className="flex items-center gap-3">
                                        <div className="font-mono text-lg font-bold text-white bg-black/40 px-4 py-2 rounded-lg border border-zinc-800 shadow-inner">
                                            ${debt.amount.toFixed(2)}
                                        </div>
                                        <button 
                                            onClick={() => handleSettle(debt)}
                                            disabled={settlingId === `${debt.from}-${debt.to}`}
                                            className="bg-emerald-600 hover:bg-emerald-500 text-white p-2 rounded-lg shadow-lg hover:shadow-emerald-900/40 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                                            title="Mark as Settled"
                                        >
                                            {settlingId === `${debt.from}-${debt.to}` ? (
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            ) : (
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                                </svg>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
