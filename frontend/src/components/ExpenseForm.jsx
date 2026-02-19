import React, { useState } from 'react';

const ExpenseForm = ({ members, onAddExpense }) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [paidBy, setPaidBy] = useState('');
  const [involvedMembers, setInvolvedMembers] = useState([]);
  const [isAdvanced, setIsAdvanced] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!paidBy || !amount || !description) {
        return;
    }

    const finalInvolved = isAdvanced && involvedMembers.length > 0 
        ? involvedMembers 
        : members.map(m => m.name);
    
    onAddExpense({
        paidBy,
        amount: parseFloat(amount),
        description,
        involvedMembers: finalInvolved
    });

    setAmount('');
    setDescription('');
    // Keep payer selected for convenience
    setInvolvedMembers([]);
    setIsAdvanced(false);
  };

  const toggleMemberInvolvement = (memberName) => {
      if (involvedMembers.includes(memberName)) {
          setInvolvedMembers(involvedMembers.filter(m => m !== memberName));
      } else {
          setInvolvedMembers([...involvedMembers, memberName]);
      }
  };

  // Initialize involved members when switching to advanced mode
  const handleAdvancedToggle = () => {
      if (!isAdvanced) {
          setInvolvedMembers(members.map(m => m.name));
      }
      setIsAdvanced(!isAdvanced);
  };

  const isFormValid = paidBy && amount && description && (!isAdvanced || involvedMembers.length > 0);

  return (
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Payer</label>
            <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg blur opacity-20 group-hover:opacity-50 transition duration-300"></div>
                <div className="relative">
                    <select 
                        value={paidBy} 
                        onChange={(e) => setPaidBy(e.target.value)} 
                        required
                        className="block w-full pl-4 pr-10 py-3 text-base bg-zinc-900 border border-zinc-700 rounded-lg focus:outline-none text-zinc-100 placeholder-zinc-500 appearance-none cursor-pointer transition-colors focus:border-purple-500 hover:bg-zinc-800"
                        style={{backgroundImage: 'none'}}
                    >
                        <option value="" disabled className="text-zinc-500">Select payer...</option>
                        {members.map(m => (
                            <option key={m.id} value={m.name} className="bg-zinc-800">{m.name}</option>
                        ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-zinc-500">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>
            </div>
        </div>

        <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Description</label>
             <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg blur opacity-20 group-hover:opacity-50 transition duration-300"></div>
                <div className="relative flex items-center">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500">
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                        </svg>
                    </div>
                    <input 
                        type="text" 
                        value={description} 
                        onChange={(e) => setDescription(e.target.value)} 
                        placeholder="What's this for?" 
                        required 
                        className="block w-full pl-12 pr-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg focus:outline-none text-zinc-100 placeholder-zinc-600 focus:border-cyan-500 transition-colors hover:bg-zinc-800"
                    />
                </div>
            </div>
        </div>

        <div>
           <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Amount</label>
            <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg blur opacity-20 group-hover:opacity-50 transition duration-300"></div>
                <div className="relative flex items-center">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <span className="text-zinc-400 font-bold">$</span>
                    </div>
                    <input 
                        type="number" 
                        step="0.01"
                        min="0.01"
                        value={amount} 
                        onChange={(e) => setAmount(e.target.value)} 
                        placeholder="0.00" 
                        required 
                        className="block w-full pl-8 pr-16 py-3 bg-zinc-900 border border-zinc-700 rounded-lg focus:outline-none text-zinc-100 placeholder-zinc-600 focus:border-emerald-500 font-mono tracking-wider transition-colors hover:bg-zinc-800"
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                        <span className="text-xs font-bold text-zinc-500 bg-zinc-800 px-2 py-1 rounded">USD</span>
                    </div>
                </div>
            </div>
        </div>
        
        {/* Advanced Split Toggle */}
        <div className="pt-2">
            <button 
                type="button"
                onClick={handleAdvancedToggle}
                className="text-xs font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
            >
                {isAdvanced ? 'Hide splitting options' : 'Split with specific people?'}
                <svg className={`w-3 h-3 transition-transform ${isAdvanced ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            
            {isAdvanced && (
                <div className="mt-3 p-3 bg-zinc-800/50 rounded-lg border border-zinc-700 animate-fadeIn">
                    <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">For whom?</label>
                    <div className="flex flex-wrap gap-2">
                        {members.map(member => (
                            <button
                                key={member.id}
                                type="button"
                                onClick={() => toggleMemberInvolvement(member.name)}
                                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                                    involvedMembers.includes(member.name)
                                    ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.2)]'
                                    : 'bg-zinc-800 border-zinc-600 text-zinc-500 hover:border-zinc-500'
                                }`}
                            >
                                {member.name}
                            </button>
                        ))}
                    </div>
                     {involvedMembers.length === 0 && (
                        <p className="text-red-400 text-xs mt-2">Select at least one person.</p>
                    )}
                </div>
            )}
        </div>

        <button 
            type="submit" 
            disabled={members.length < 2 || !isFormValid}
            className={`group w-full relative flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white transition-all duration-300 overflow-hidden transform
                ${members.length < 2 || !isFormValid
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border-zinc-700' 
                : 'bg-gradient-to-r from-cyan-600 via-blue-500 to-purple-600 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] active:scale-[0.98]'
            }`}
        >
            {/* Shimmer effect */}
            {isFormValid && members.length >= 2 && (
                <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            )}
            
            <span className="relative z-10 flex items-center gap-2">
                {members.length < 2 ? 'Need more members' : 'Add Expense'}
                {isFormValid && members.length >= 2 && (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                )}
            </span>
        </button>
      </form>
  );
};

export default ExpenseForm;
