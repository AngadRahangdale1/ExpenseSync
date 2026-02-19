import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './index.css';

// Components
import MemberList from './components/MemberList';
import ExpenseForm from './components/ExpenseForm';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import SpendingCharts from './components/SpendingCharts';

const CreditCardIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
    </svg>
);

function App() {
  const [members, setMembers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [debts, setDebts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [membersRes, transactionsRes, debtsRes] = await Promise.all([
        axios.get('/api/members'),
        axios.get('/api/transactions'),
        axios.get('/api/debts')
      ]);

      setMembers(membersRes.data);
      setTransactions(transactionsRes.data);
      setDebts(debtsRes.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching data:", err);
      // Don't show error immediately on loading, only if it persists or is critical
      if (members.length === 0) setError("Failed to load data. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddMember = async (name) => {
      try {
          await axios.post('/api/members', { name });
          fetchData();
      } catch (err) {
          alert("Error adding member: " + (err.response?.data?.error || err.message));
      }
  };

  const handleAddExpense = async (expenseData) => {
      try {
          await axios.post('/api/expenses', expenseData);
          fetchData();
      } catch (err) {
          alert("Error adding expense: " + (err.response?.data?.error || err.message));
      }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-300 selection:bg-cyan-500/30">
        
      {/* 3D Background Elements */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-900/20 rounded-full blur-3xl animate-[float_8s_ease-in-out_infinite]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-cyan-900/20 rounded-full blur-3xl animate-[float_10s_ease-in-out_infinite_reverse]"></div>
      </div>

      {/* Navigation Bar */}
      <nav className="border-b border-zinc-800 bg-black/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center gap-4">
              <div className="p-2 relative group">
                <div className="absolute inset-0 bg-cyan-500 rounded-lg blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <CreditCardIcon />
              </div>
              <span className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-sm tracking-tight">
                ExpenseSync
              </span>
            </div>
            <div className="flex items-center">
              <div className="text-xs font-bold text-zinc-400 bg-zinc-900/80 px-4 py-2 rounded-full border border-zinc-700/50 shadow-[0_0_15px_rgba(0,0,0,0.3)] backdrop-blur-md">
                <span className="text-cyan-400">{members.length}</span> Members • <span className="text-purple-400">{transactions.length}</span> Txns
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        
        {loading && (
             <div className="flex flex-col justify-center items-center h-64 gap-4">
                <div className="relative w-16 h-16">
                    <div className="absolute inset-0 border-4 border-zinc-800 rounded-full"></div>
                    <div className="absolute inset-0 border-t-4 border-cyan-500 rounded-full animate-spin shadow-[0_0_15px_rgba(34,211,238,0.5)]"></div>
                </div>
                <p className="text-zinc-500 text-sm animate-pulse">Syncing data...</p>
             </div>
        )}

        {error && (
            <div className="bg-red-900/20 border border-red-500/50 p-4 mb-8 rounded-xl backdrop-blur-sm relative overflow-hidden">
                <div className="absolute inset-0 bg-red-500/5 animate-pulse"></div>
                <div className="relative flex items-center gap-3">
                    <div className="p-2 bg-red-500/10 rounded-full">
                        <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <p className="text-sm text-red-200 font-medium">{error}</p>
                </div>
            </div>
        )}

        {!loading && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Actions */}
              <div className="lg:col-span-4 space-y-8">
                  {/* Quick Actions Card */}
                  <div className="card-3d bg-zinc-900/80 backdrop-blur-md rounded-2xl border border-zinc-800 shadow-2xl relative overflow-hidden group">
                     {/* Glossy overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
                    
                    <div className="p-5 border-b border-zinc-800/50 flex items-center justify-between">
                        <h2 className="text-lg font-bold text-white tracking-wide">Quick Actions</h2>
                        <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_cyan]"></div>
                    </div>
                    <div className="p-6">
                        <ExpenseForm members={members} onAddExpense={handleAddExpense} />
                    </div>
                  </div>

                  {/* Members Card */}
                  <div className="card-3d bg-zinc-900/80 backdrop-blur-md rounded-2xl border border-zinc-800 shadow-2xl">
                     <div className="p-5 border-b border-zinc-800/50 flex justify-between items-center">
                        <h2 className="text-lg font-bold text-white tracking-wide">Squad</h2>
                        <span className="text-xs font-bold bg-zinc-800 text-cyan-400 px-2.5 py-1 rounded-md border border-zinc-700">{members.length}</span>
                    </div>
                    <MemberList members={members} onAddMember={handleAddMember} />
                  </div>
              </div>

              {/* Right Column: Data */}
              <div className="lg:col-span-8 space-y-8">
                <SpendingCharts transactions={transactions} members={members} />
                <Dashboard debts={debts} members={members} transactions={transactions} refreshData={fetchData} />
                <Transactions transactions={transactions} />
              </div>
          </div>
        )}
      </main>
      
      <footer className="border-t border-zinc-900 bg-black py-8 mt-auto z-10">
        <div className="max-w-7xl mx-auto px-4 text-center text-zinc-600 text-sm">
            &copy; {new Date().getFullYear()} ExpenseSync. <span className="text-zinc-500">Built for the future.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
