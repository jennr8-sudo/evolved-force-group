import React, { useState } from 'react';
import { PROJECTS, TASK_STATUSES, USERS } from '../constants';
import type { Task, TaskStatus, Project } from '../types';
import GoogleDocsIcon from './icons/GoogleDocsIcon';
import GoogleSheetsIcon from './icons/GoogleSheetsIcon';
import GoogleSlidesIcon from './icons/GoogleSlidesIcon';
import GoogleDriveIcon from './icons/GoogleDriveIcon';
import NewProjectModal from './NewProjectModal';

const FileTypeIcon: React.FC<{ type: 'doc' | 'sheet' | 'slide' | 'drive' }> = ({ type }) => {
  switch (type) {
    case 'doc': return <GoogleDocsIcon className="w-4 h-4 text-blue-600" />;
    case 'sheet': return <GoogleSheetsIcon className="w-4 h-4 text-green-600" />;
    case 'slide': return <GoogleSlidesIcon className="w-4 h-4 text-yellow-500" />;
    case 'drive': return <GoogleDriveIcon className="w-4 h-4 text-gray-500" />;
    default: return null;
  }
};

const TaskCard: React.FC<{ task: Task }> = ({ task }) => {
  const assignee = USERS.find(user => user.id === task.assigneeId);
  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-4 cursor-grab active:cursor-grabbing">
      <h4 className="font-semibold text-gray-800 text-sm mb-2">{task.title}</h4>
      <p className="text-xs text-gray-500 mb-3 line-clamp-2">{task.description}</p>
      <div className="flex justify-between items-center mt-3">
        <div className="flex items-center space-x-1">
          {task.attachments.map(file => (
            <a href={file.url} key={file.id} className="group relative" title={file.name}>
                <FileTypeIcon type={file.type} />
                <span className="absolute bottom-full mb-2 w-max px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {file.name}
                </span>
            </a>
          ))}
        </div>
        <div className="flex items-center">
          <div className="text-right mr-3">
            {assignee && <p className="text-xs font-medium text-gray-800 truncate" title={assignee.name}>{assignee.name}</p>}
            <p className="text-xs text-gray-500">
              Due: {new Date(task.dueDate).toLocaleDateString(undefined, {month: 'short', day: 'numeric'})}
            </p>
          </div>
          {assignee && (
            <img 
              src={assignee.avatarUrl} 
              alt={assignee.name} 
              className="w-8 h-8 rounded-full"
              title={assignee.name}
            />
          )}
        </div>
      </div>
    </div>
  );
};

const StatusColumn: React.FC<{ status: TaskStatus; tasks: Task[] }> = ({ status, tasks }) => {
  const statusColors: Record<TaskStatus, string> = {
    'To Do': 'bg-gray-200 text-gray-800',
    'In Progress': 'bg-blue-200 text-blue-800',
    'In Review': 'bg-yellow-200 text-yellow-800',
    'Done': 'bg-green-200 text-green-800',
  };

  return (
    <div className="flex-shrink-0 w-80 bg-gray-100 rounded-xl p-3">
      <div className="flex items-center justify-between mb-4 px-1">
        <h3 className={`text-sm font-bold px-3 py-1 rounded-full ${statusColors[status]}`}>{status}</h3>
        <span className="text-sm font-bold text-gray-500">{tasks.length}</span>
      </div>
      <div className="h-full overflow-y-auto">
        {tasks.map(task => <TaskCard key={task.id} task={task} />)}
      </div>
    </div>
  );
};

interface ProjectsBoardProps {
  tasks: Task[];
}

const ProjectsBoard: React.FC<ProjectsBoardProps> = ({ tasks }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // For this example, we'll just show tasks for the first project
  const currentProject = PROJECTS[0];
  const projectTasks = tasks.filter(task => task.projectId === currentProject.id);

  const handleCreateProject = (projectData: Omit<Project, 'id'>) => {
    console.log("Creating new project with data:", projectData);
    // In a real app, this would update state and persist the new project.
    alert(`Project "${projectData.name}" created! (Check console for details)`);
    setIsModalOpen(false);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
            <h2 className="text-2xl font-bold text-gray-900">{currentProject.name}</h2>
            <p className="text-gray-600">{currentProject.description}</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
        >
          <span className="material-icons mr-2">add</span>
          New Project
        </button>
      </div>
      <div className="flex-1 flex space-x-4 overflow-x-auto pb-4">
        {TASK_STATUSES.map(status => (
          <StatusColumn
            key={status}
            status={status}
            tasks={projectTasks.filter(task => task.status === status)}
          />
        ))}
      </div>
      <NewProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleCreateProject}
      />
    </div>
  );
};

export default ProjectsBoard;