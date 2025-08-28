
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PROJECTS, USERS } from '../constants';
import type { Task } from '../types';

const StatCard: React.FC<{ icon: string; title: string; value: string | number; color: string }> = ({ icon, title, value, color }) => (
  <div className="bg-white p-6 rounded-lg shadow flex items-center">
    <div className={`p-3 rounded-full mr-4 ${color}`}>
      <span className="material-icons text-white">{icon}</span>
    </div>
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

interface DashboardProps {
  tasks: Task[];
}

const Dashboard: React.FC<DashboardProps> = ({ tasks }) => {
  const tasksDueSoon = tasks.filter(task => {
    const dueDate = new Date(task.dueDate);
    const today = new Date();
    const threeDaysFromNow = new Date();
    threeDaysFromNow.setDate(today.getDate() + 3);
    return dueDate > today && dueDate <= threeDaysFromNow;
  }).length;
  
  const tasksByStatus = tasks.reduce((acc, task) => {
    acc[task.status] = (acc[task.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.keys(tasksByStatus).map(key => ({
    name: key,
    tasks: tasksByStatus[key],
  }));

  const recentTasks = tasks.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon="folder" title="Active Projects" value={PROJECTS.length} color="bg-primary" />
        <StatCard icon="list_alt" title="Total Tasks" value={tasks.length} color="bg-secondary" />
        <StatCard icon="pending_actions" title="Tasks Due Soon" value={tasksDueSoon} color="bg-warning" />
        <StatCard icon="group" title="Team Members" value={USERS.length} color="bg-danger" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Tasks by Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="tasks" fill="#4285F4" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Tasks</h3>
          <ul className="space-y-4">
            {recentTasks.map(task => {
              const assignee = USERS.find(u => u.id === task.assigneeId);
              return (
                <li key={task.id} className="flex items-center">
                  <img src={assignee?.avatarUrl} alt={assignee?.name} className="w-8 h-8 rounded-full mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">{task.title}</p>
                    <p className="text-xs text-gray-500">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;