
import React from 'react';
import { USERS } from '../constants';
import type { User, Task } from '../types';

const WorkloadBar: React.FC<{ tasks: Task[] }> = ({ tasks }) => {
    const totalTasks = tasks.length;
    if (totalTasks === 0) {
        return <div className="text-sm text-gray-500">No tasks assigned</div>;
    }
    const completedTasks = tasks.filter(t => t.status === 'Done').length;
    const percentage = Math.round((completedTasks / totalTasks) * 100);

    return (
        <div className="w-full">
            <div className="flex justify-between mb-1">
                <span className="text-xs font-medium text-gray-700">{completedTasks} / {totalTasks} tasks completed</span>
                <span className="text-xs font-medium text-primary">{percentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className="bg-primary h-2.5 rounded-full" style={{ width: `${percentage}%` }}></div>
            </div>
        </div>
    );
};

const TeamMemberCard: React.FC<{ user: User; tasks: Task[] }> = ({ user, tasks }) => {
    const userTasks = tasks.filter(task => task.assigneeId === user.id);
    const upcomingTask = userTasks.filter(t => new Date(t.dueDate) > new Date()).sort((a,b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())[0];

    return (
        <div className="bg-white p-6 rounded-lg shadow-md flex flex-col">
            <div className="flex items-center mb-4">
                <img src={user.avatarUrl} alt={user.name} className="w-16 h-16 rounded-full mr-4"/>
                <div>
                    <h3 className="text-lg font-bold text-gray-900">{user.name}</h3>
                    <p className="text-sm text-gray-500">{user.email}</p>
                </div>
            </div>
            <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-600 mb-2">Current Workload</h4>
                <WorkloadBar tasks={userTasks} />
            </div>
            <div className="flex-grow">
                <h4 className="text-sm font-semibold text-gray-600 mb-2">Next Upcoming Task</h4>
                {upcomingTask ? (
                     <div className="bg-gray-50 p-3 rounded-md">
                        <p className="text-sm font-medium text-gray-800">{upcomingTask.title}</p>
                        <p className="text-xs text-gray-500">Due: {new Date(upcomingTask.dueDate).toLocaleDateString()}</p>
                    </div>
                ) : (
                    <div className="bg-gray-50 p-3 rounded-md text-center">
                        <p className="text-sm text-gray-500">All caught up!</p>
                    </div>
                )}
            </div>
            <div className="mt-6 flex items-center space-x-3">
                <button className="flex-1 flex items-center justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                    <span className="material-icons text-base mr-2">list_alt</span>
                    View Tasks
                </button>
                <a
                    href={`mailto:${user.email}`}
                    className="flex-1 flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                >
                    <span className="material-icons text-base mr-2">email</span>
                    Email
                </a>
            </div>
        </div>
    )
}

interface TeamViewProps {
    tasks: Task[];
}

const TeamView: React.FC<TeamViewProps> = ({ tasks }) => {
  return (
    <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {USERS.map(user => (
                <TeamMemberCard key={user.id} user={user} tasks={tasks} />
            ))}
        </div>
    </div>
  );
};

export default TeamView;
