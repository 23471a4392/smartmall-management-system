import React, { useState } from 'react';
import { CheckSquare, Clock, Play, CheckCircle2, AlertTriangle, Filter } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useNotification } from '../../context/NotificationContext';

export default function EmployeeTasks() {
  const { currentUser } = useAuth();
  const { tasks, updateTaskStatus } = useMallOperations();
  const { showToast } = useNotification();

  const [filterStatus, setFilterStatus] = useState('all');

  const myTasks = tasks.filter(t => t.assignedTo === (currentUser?.id || 'usr-employee-john'));

  const filtered = myTasks.filter(t => {
    return filterStatus === 'all' || t.status.toLowerCase() === filterStatus.toLowerCase();
  });

  const handleStatusChange = (taskId, newStatus, taskName) => {
    updateTaskStatus(taskId, newStatus);
    showToast(`Task "${taskName}" updated to ${newStatus}!`, 'info');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <CheckSquare size={22} className="text-blue-600" />
            <span>Shift Operational Tasks & Checklists</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage your daily floor assignments, inventory restocks, and counter opening/closing routines.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {['all', 'pending', 'in progress', 'completed'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition ${
                filterStatus === st
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Tasks List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((task) => (
          <div
            key={task.id}
            className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                    task.priority === 'High'
                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      : task.priority === 'Medium'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {task.priority} Priority
                </span>
                <span className="text-[10px] text-slate-400">Due: {task.dueDate}</span>
              </div>

              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">{task.name}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{task.description}</p>
            </div>

            <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
              <span
                className={`text-[11px] font-bold ${
                  task.status === 'Completed'
                    ? 'text-emerald-600'
                    : task.status === 'In Progress'
                    ? 'text-blue-600'
                    : 'text-amber-600'
                }`}
              >
                ● Status: {task.status}
              </span>

              <div className="flex items-center gap-2">
                {task.status === 'Pending' && (
                  <button
                    onClick={() => handleStatusChange(task.id, 'In Progress', task.name)}
                    className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition flex items-center gap-1 shadow-sm"
                  >
                    <Play size={12} />
                    <span>Start Task</span>
                  </button>
                )}

                {task.status === 'In Progress' && (
                  <button
                    onClick={() => handleStatusChange(task.id, 'Completed', task.name)}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition flex items-center gap-1 shadow-sm"
                  >
                    <CheckCircle2 size={13} />
                    <span>Mark Done</span>
                  </button>
                )}

                {task.status === 'Completed' && (
                  <button
                    onClick={() => handleStatusChange(task.id, 'In Progress', task.name)}
                    className="px-2.5 py-1 rounded-xl text-xs font-semibold text-slate-400 hover:underline"
                  >
                    Reopen
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
