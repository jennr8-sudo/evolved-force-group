
import React, { useState } from 'react';
import { USERS } from '../constants';
import type { Task, Meeting } from '../types';
import TaskModal from './TaskModal';
import ScheduleMeetingModal from './ScheduleMeetingModal';

interface CalendarViewProps {
    tasks: Task[];
    setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
    meetings: Meeting[];
    setMeetings: React.Dispatch<React.SetStateAction<Meeting[]>>;
}

const CalendarView: React.FC<CalendarViewProps> = ({ tasks, setTasks, meetings, setMeetings }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isSyncing, setIsSyncing] = useState(false);
  
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  
  const [isMeetingModalOpen, setIsMeetingModalOpen] = useState(false);
  const [meetingToEdit, setMeetingToEdit] = useState<Meeting | null>(null);

  const [defaultDate, setDefaultDate] = useState<string | undefined>(undefined);

  const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
  const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
  const startDate = new Date(startOfMonth);
  startDate.setDate(startDate.getDate() - startDate.getDay());
  const endDate = new Date(endOfMonth);
  endDate.setDate(endDate.getDate() + (6 - endDate.getDay()));

  const days = [];
  let day = new Date(startDate);

  while (day <= endDate) {
    days.push(new Date(day));
    day.setDate(day.getDate() + 1);
  }

  const tasksByDate: { [key: string]: Task[] } = {};
  tasks.forEach(task => {
    const dateKey = new Date(task.dueDate).toDateString();
    if (!tasksByDate[dateKey]) {
      tasksByDate[dateKey] = [];
    }
    tasksByDate[dateKey].push(task);
  });
  
  const meetingsByDate: { [key: string]: Meeting[] } = {};
  meetings.forEach(meeting => {
    // Note: Meeting date is YYYY-MM-DD, needs careful parsing to avoid timezone issues.
    const [year, month, day] = meeting.date.split('-').map(Number);
    const dateKey = new Date(year, month - 1, day).toDateString();
    if (!meetingsByDate[dateKey]) {
        meetingsByDate[dateKey] = [];
    }
    meetingsByDate[dateKey].push(meeting);
  });
  
  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };
  
  const handleCalendarSync = async () => {
    setIsSyncing(true);
    console.log("Simulating sync with Google Calendar. Tasks to be synced:", tasks);

    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSyncing(false);
    alert('Tasks successfully synced with Google Calendar!');
  };

  const handleDayClick = (date: Date) => {
      setTaskToEdit(null);
      setDefaultDate(date.toISOString().split('T')[0]);
      setIsTaskModalOpen(true);
  };
  
  const handleTaskClick = (task: Task) => {
      setTaskToEdit(task);
      setDefaultDate(undefined);
      setIsTaskModalOpen(true);
  };

  const handleSaveTask = (savedTask: Task) => {
      setTasks(prevTasks => {
          const index = prevTasks.findIndex(t => t.id === savedTask.id);
          if (index > -1) {
              const newTasks = [...prevTasks];
              newTasks[index] = savedTask;
              return newTasks;
          } else {
              return [...prevTasks, savedTask];
          }
      });
      setIsTaskModalOpen(false);
  };
  
  const handleOpenMeetingModal = (date?: Date) => {
      setMeetingToEdit(null);
      setDefaultDate(date ? date.toISOString().split('T')[0] : new Date().toISOString().split('T')[0]);
      setIsMeetingModalOpen(true);
  };
  
  const handleMeetingClick = (meeting: Meeting) => {
      setMeetingToEdit(meeting);
      setDefaultDate(undefined);
      setIsMeetingModalOpen(true);
  };

  const handleSaveMeeting = (savedMeeting: Meeting) => {
      setMeetings(prevMeetings => {
          const index = prevMeetings.findIndex(m => m.id === savedMeeting.id);
          if (index > -1) {
              const newMeetings = [...prevMeetings];
              newMeetings[index] = savedMeeting;
              return newMeetings;
          } else {
              return [...prevMeetings, savedMeeting];
          }
      });
      setIsMeetingModalOpen(false);
  };


  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <>
        <div className="bg-white p-6 rounded-lg shadow-md h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                    <h2 className="text-xl font-bold text-gray-800">
                        {currentDate.toLocaleString('default', { month: 'long' })} {currentDate.getFullYear()}
                    </h2>
                    <div className="ml-6 flex items-center">
                        <button onClick={handlePrevMonth} className="p-1 rounded-full hover:bg-gray-100 text-gray-500"><span className="material-icons">chevron_left</span></button>
                        <button onClick={handleNextMonth} className="p-1 rounded-full hover:bg-gray-100 text-gray-500"><span className="material-icons">chevron_right</span></button>
                    </div>
                </div>
                <div className="flex items-center space-x-2">
                    <button 
                        onClick={() => handleOpenMeetingModal()}
                        className="flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-secondary hover:bg-green-700"
                        >
                        <span className="material-icons text-base mr-2">video_call</span>
                        Schedule Meeting
                    </button>
                    <button 
                        onClick={handleCalendarSync}
                        disabled={isSyncing}
                        className="flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark disabled:bg-primary-dark disabled:opacity-75 disabled:cursor-not-allowed"
                        >
                        <span className={`material-icons text-base mr-2 ${isSyncing ? 'animate-spin' : ''}`}>sync</span>
                        {isSyncing ? 'Syncing...' : 'Sync with Google Calendar'}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-7 flex-grow">
                {weekDays.map(d => (
                    <div key={d} className="text-center font-semibold text-sm text-gray-600 py-2 border-b">{d}</div>
                ))}
                {days.map((d, index) => {
                const isToday = d.toDateString() === new Date().toDateString();
                const isCurrentMonth = d.getMonth() === currentDate.getMonth();
                const tasksForDay = tasksByDate[d.toDateString()] || [];
                const meetingsForDay = (meetingsByDate[d.toDateString()] || []).sort((a,b) => a.startTime.localeCompare(b.startTime));

                return (
                    <div 
                        key={index} 
                        className={`border-r border-b p-2 flex flex-col ${isCurrentMonth ? 'cursor-pointer hover:bg-gray-50' : 'bg-gray-50 text-gray-400'}`}
                        onClick={() => isCurrentMonth && handleDayClick(d)}
                    >
                        <span className={`self-end text-sm font-medium ${isToday ? 'bg-primary text-white rounded-full h-6 w-6 flex items-center justify-center' : ''}`}>{d.getDate()}</span>
                        <div className="flex-grow overflow-y-auto text-xs space-y-1 mt-1">
                            {meetingsForDay.map(meeting => (
                                 <div 
                                    key={meeting.id} 
                                    className="bg-green-100 text-green-800 p-1 rounded flex items-center cursor-pointer hover:bg-green-200 transition-all duration-200 ease-in-out transform hover:scale-105 hover:shadow-lg" 
                                    title={`${meeting.startTime} - ${meeting.title}`}
                                    onClick={(e) => { e.stopPropagation(); handleMeetingClick(meeting); }}
                                >
                                    <span className="material-icons text-sm mr-1">videocam</span>
                                    <span className="font-semibold">{meeting.startTime}</span>
                                    <span className="truncate ml-1">{meeting.title}</span>
                                </div>
                            ))}
                            {tasksForDay.map(task => {
                                const assignee = USERS.find(u => u.id === task.assigneeId);
                                return (
                                    <div 
                                        key={task.id} 
                                        className="bg-blue-100 text-blue-800 p-1 rounded flex items-center cursor-pointer hover:bg-blue-200" 
                                        title={task.title}
                                        onClick={(e) => { e.stopPropagation(); handleTaskClick(task); }}
                                    >
                                        {assignee && <img src={assignee.avatarUrl} className="w-4 h-4 rounded-full mr-1" alt={assignee.name} />}
                                        <span className="truncate">{task.title}</span>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                );
                })}
            </div>
        </div>
        <TaskModal
            isOpen={isTaskModalOpen}
            onClose={() => setIsTaskModalOpen(false)}
            onSave={handleSaveTask}
            taskToEdit={taskToEdit}
            defaultDate={defaultDate}
        />
        <ScheduleMeetingModal
            isOpen={isMeetingModalOpen}
            onClose={() => setIsMeetingModalOpen(false)}
            onSave={handleSaveMeeting}
            meetingToEdit={meetingToEdit}
            defaultDate={defaultDate}
        />
    </>
  );
};

export default CalendarView;
