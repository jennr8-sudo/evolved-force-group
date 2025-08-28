import React, { useState, useEffect } from 'react';
import { USERS } from '../constants';
import type { User, Meeting } from '../types';

interface ScheduleMeetingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (meeting: Meeting) => void;
  meetingToEdit?: Meeting | null;
  defaultDate?: string;
}

const ScheduleMeetingModal: React.FC<ScheduleMeetingModalProps> = ({ isOpen, onClose, onSave, meetingToEdit, defaultDate }) => {
  const [title, setTitle] = useState('');
  const [agenda, setAgenda] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const [attendeeIds, setAttendeeIds] = useState<string[]>([]);
  const [meetLink, setMeetLink] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (meetingToEdit) {
        setTitle(meetingToEdit.title);
        setAgenda(meetingToEdit.agenda);
        setDate(meetingToEdit.date);
        setStartTime(meetingToEdit.startTime);
        setEndTime(meetingToEdit.endTime);
        setAttendeeIds(meetingToEdit.attendeeIds);
        setMeetLink(meetingToEdit.meetLink);
      } else {
        // Reset for new meeting
        setTitle('');
        setAgenda('');
        setDate(defaultDate || new Date().toISOString().split('T')[0]);
        setStartTime('09:00');
        setEndTime('10:00');
        setAttendeeIds([]);
        setMeetLink(null);
      }
    }
  }, [isOpen, meetingToEdit, defaultDate]);

  const handleAttendeeChange = (userId: string) => {
    setAttendeeIds(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleGenerateMeetLink = () => {
    const randomStr = Math.random().toString(36).substring(2, 12).replace(/(\w{3})(\w{4})(\w{3})/, '$1-$2-$3');
    setMeetLink(`https://meet.google.com/${randomStr}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Meeting title is required.');
      return;
    }
    
    const savedMeeting: Meeting = {
      id: meetingToEdit?.id || `m-${Date.now()}`,
      title,
      agenda,
      date,
      startTime,
      endTime,
      attendeeIds,
      meetLink,
    };
    
    onSave(savedMeeting);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" onClick={onClose} aria-modal="true" role="dialog">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">{meetingToEdit ? 'Edit Meeting' : 'Schedule New Meeting'}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            <span className="material-icons">close</span>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div>
              <div className="mb-4">
                <label htmlFor="meetingTitle" className="block text-sm font-medium text-gray-700 mb-1">Meeting Title</label>
                <input
                  type="text"
                  id="meetingTitle"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="meetingAgenda" className="block text-sm font-medium text-gray-700 mb-1">Agenda</label>
                <textarea
                  id="meetingAgenda"
                  value={agenda}
                  onChange={(e) => setAgenda(e.target.value)}
                  rows={6}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                  placeholder="- Topic 1&#10;- Topic 2&#10;- Topic 3"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Link</label>
                {meetLink ? (
                  <div className="flex items-center justify-between p-2 bg-gray-100 rounded-md">
                    <a href={meetLink} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline truncate">{meetLink}</a>
                    <button type="button" onClick={() => navigator.clipboard.writeText(meetLink)} className="ml-2 p-1 rounded-full hover:bg-gray-200 text-gray-600">
                      <span className="material-icons text-base">content_copy</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleGenerateMeetLink}
                    className="w-full flex items-center justify-center py-2 px-4 border border-dashed border-gray-400 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-100"
                  >
                    <span className="material-icons mr-2">duo</span>
                    Generate Google Meet Link
                  </button>
                )}
              </div>
            </div>

            {/* Right Column */}
            <div>
              <div className="mb-4">
                <label htmlFor="meetingDate" className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                  type="date"
                  id="meetingDate"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="startTime" className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                  <input type="time" id="startTime" value={startTime} onChange={e => setStartTime(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md"/>
                </div>
                <div>
                  <label htmlFor="endTime" className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                  <input type="time" id="endTime" value={endTime} onChange={e => setEndTime(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md"/>
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Attendees</label>
                <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto p-2 border border-gray-200 rounded-md bg-gray-50">
                  {USERS.map(user => (
                    <label key={user.id} className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-100 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={attendeeIds.includes(user.id)}
                        onChange={() => handleAttendeeChange(user.id)}
                        className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary"
                      />
                      <img src={user.avatarUrl} alt={user.name} className="w-8 h-8 rounded-full" />
                      <div>
                        <p className="text-sm font-medium text-gray-800">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-4 mt-8">
            <button
              type="button"
              onClick={onClose}
              className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              {meetingToEdit ? 'Save Changes' : 'Schedule Meeting'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ScheduleMeetingModal;
