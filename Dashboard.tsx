
import React from 'react';
import { AppData, Priority } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface DashboardProps {
  data: AppData;
}

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  const totalExpenses = data.expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalIncome = data.incomes.reduce((sum, i) => sum + i.amount, 0);
  const netBalance = totalIncome - totalExpenses;
  const pendingTasks = data.tasks.filter(t => !t.completed).length;

  const expenseByCategory = data.expenses.reduce((acc: any, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const pieData = Object.keys(expenseByCategory).map(key => ({
    name: key,
    value: expenseByCategory[key]
  }));

  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b', '#10b981'];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-700 pb-10">
      {/* Welcome Header */}
      <div className="flex flex-col space-y-2">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome back!</h2>
        <p className="text-slate-500 font-medium">Here's a snapshot of your life today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Total Income" 
          value={`$${totalIncome.toLocaleString()}`} 
          icon="fa-hand-holding-usd" 
          color="bg-emerald-500" 
          trend="+ Today"
        />
        <StatCard 
          label="Total Expenses" 
          value={`$${totalExpenses.toLocaleString()}`} 
          icon="fa-wallet" 
          color="bg-rose-500" 
          trend="Tracked"
        />
        <StatCard 
          label="Net Balance" 
          value={`$${netBalance.toLocaleString()}`} 
          icon="fa-balance-scale" 
          color={netBalance >= 0 ? "bg-indigo-500" : "bg-orange-500"} 
          trend="Balance"
        />
        <StatCard 
          label="Pending Tasks" 
          value={pendingTasks.toString()} 
          icon="fa-tasks" 
          color="bg-amber-500" 
          trend="Action items"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Charts Section */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold flex items-center text-slate-800">
              <i className="fas fa-chart-pie text-indigo-500 mr-3"></i>
              Expense Distribution
            </h3>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full">Automatic categorization</div>
          </div>
          <div className="h-[300px] w-full">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-300 border-2 border-dashed border-slate-100 rounded-3xl">
                <i className="fas fa-chart-bar text-5xl mb-3 opacity-20"></i>
                <p className="font-medium">Start adding expenses to see insights</p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Tasks Quick View */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-lg font-bold mb-8 flex items-center text-slate-800">
            <i className="fas fa-check-double text-emerald-500 mr-3"></i>
            Up Next
          </h3>
          <div className="space-y-4">
            {data.tasks.filter(t => !t.completed).slice(0, 5).map(task => (
              <div key={task.id} className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50/50 transition-colors border border-transparent hover:border-indigo-100 group">
                <div className={`w-1.5 h-10 rounded-full ${
                  task.priority === Priority.HIGH ? 'bg-rose-500' :
                  task.priority === Priority.MEDIUM ? 'bg-amber-500' : 'bg-slate-300'
                }`} />
                <div className="flex-1 overflow-hidden">
                  <p className="font-bold text-slate-800 text-sm truncate group-hover:text-indigo-600 transition-colors">{task.title}</p>
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-tighter mt-0.5">{task.priority} Priority</p>
                </div>
              </div>
            ))}
            {data.tasks.filter(t => !t.completed).length === 0 && (
              <div className="py-12 text-center text-slate-400 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <p className="text-sm font-medium italic">You're all caught up!</p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Recent Notes Grid */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-lg font-bold flex items-center text-slate-800">
            <i className="fas fa-sticky-note text-amber-500 mr-3"></i>
            Latest Notes
          </h3>
          <button className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors">View All</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.notes.slice(0, 3).map(note => (
            <div key={note.id} className="p-6 rounded-2xl border border-slate-100 bg-amber-50/20 hover:bg-amber-50/40 transition-all border-l-4 border-l-amber-400">
              <h4 className="font-bold text-slate-800 mb-2 truncate">{note.title}</h4>
              <p className="text-sm text-slate-600 line-clamp-2 mb-4 leading-relaxed">{note.content}</p>
              <div className="flex flex-wrap gap-2">
                {note.tags.slice(0, 2).map(tag => (
                  <span key={tag} className="text-[9px] bg-white border border-amber-100 px-2 py-0.5 rounded-full text-amber-600 uppercase font-bold">#{tag}</span>
                ))}
              </div>
            </div>
          ))}
          {data.notes.length === 0 && (
            <div className="col-span-full text-center text-slate-400 py-10 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
              <p className="italic font-medium">No notes recorded recently.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ label: string, value: string, icon: string, color: string, trend: string }> = ({ label, value, icon, color, trend }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group">
    <div className="flex items-start justify-between mb-6">
      <div className={`${color} w-12 h-12 rounded-2xl flex items-center justify-center text-white text-xl shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3`}>
        <i className={`fas ${icon}`}></i>
      </div>
      <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest bg-slate-50 px-2.5 py-1 rounded-full">{trend}</span>
    </div>
    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{label}</p>
    <h3 className="text-3xl font-black text-slate-900 tracking-tight truncate">{value}</h3>
  </div>
);

export default Dashboard;
