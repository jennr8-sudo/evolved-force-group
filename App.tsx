import React, { useState, useCallback } from 'react';
import type { View, Task, Meeting } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ProjectsBoard from './components/ProjectsBoard';
import TeamView from './components/TeamView';
import CalendarView from './components/CalendarView';
import DocumentsView from './components/DocumentsView';
import { TASKS as initialTasks, MEETINGS as initialMeetings } from './constants';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [meetings, setMeetings] = useState<Meeting[]>(initialMeetings);


  const renderView = useCallback(() => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard tasks={tasks} />;
      case 'projects':
        return <ProjectsBoard tasks={tasks} />;
      case 'team':
        return <TeamView tasks={tasks} />;
      case 'calendar':
        return <CalendarView tasks={tasks} setTasks={setTasks} meetings={meetings} setMeetings={setMeetings} />;
      case 'documents':
        return <DocumentsView />;
      default:
        return <Dashboard tasks={tasks} />;
    }
  }, [activeView, tasks, meetings]);

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView={activeView} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;
