import React, { useState } from 'react';

const MemberList = ({ members, onAddMember }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddMember(name);
    setName('');
  };

  return (
    <div className="p-4">
      <ul className="grid grid-cols-2 gap-3 mb-6 max-h-56 overflow-y-auto px-1 scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent">
        {members.map(member => (
          <li key={member.id} className="group relative flex items-center p-3 rounded-xl bg-zinc-800/50 border border-zinc-700/50 hover:border-cyan-500/50 hover:bg-zinc-800 transition-all duration-300 hover:translate-y-[-2px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
            {/* Member Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="relative flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-900 border border-zinc-600 flex items-center justify-center font-bold text-sm text-white shadow-inner">
                {member.name.charAt(0).toUpperCase()}
            </div>
            <span className="relative ml-3 text-sm font-medium text-zinc-300 truncate group-hover:text-white transition-colors">{member.name}</span>
          </li>
        ))}
        {members.length === 0 && (
            <li className="col-span-2 text-center py-6 text-zinc-500 text-sm flex flex-col items-center justify-center bg-zinc-900/30 rounded-xl border border-dashed border-zinc-700">
                <span className="mb-2 opacity-50 text-2xl">👻</span>
                <span>Ghost town here...</span>
            </li>
        )}
      </ul>

      <form onSubmit={handleSubmit} className="relative mt-4">
        <div className="flex items-center gap-3">
            <div className="relative flex-1 group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg blur opacity-20 group-hover:opacity-60 transition duration-500"></div>
                <div className="relative flex items-center bg-zinc-900 rounded-lg">
                    <div className="pl-3 text-zinc-500">
                         <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                    </div>
                     <input 
                        type="text" 
                        className="block w-full pl-3 pr-3 py-3 bg-transparent border-none text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-0 sm:text-sm"
                        value={name} 
                        onChange={(e) => setName(e.target.value)} 
                        placeholder="Add crew member..." 
                        required 
                    />
                </div>
               
            </div>
            <button 
                type="submit"
                className="relative bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white p-3 rounded-lg shadow-lg shadow-cyan-900/20 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed group overflow-hidden"
                disabled={!name.trim()}
            >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 relative z-10">
                    <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
                </svg>
            </button>
        </div>
      </form>
    </div>
  );
};

export default MemberList;
