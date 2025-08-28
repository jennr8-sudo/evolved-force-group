export type View = 'dashboard' | 'projects' | 'team' | 'calendar' | 'documents';

export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  email: string;
}

export type GoogleFileType = 'doc' | 'sheet' | 'slide' | 'drive';

export interface GoogleFile {
  id: string;
  name:string;
  type: GoogleFileType;
  url: string;
}

export type TaskStatus = 'To Do' | 'In Progress' | 'In Review' | 'Done';

export interface Task {
  id: string;
  title: string;
  projectId: string;
  description: string;
  status: TaskStatus;
  assigneeId: string | null;
  dueDate: string;
  attachments: GoogleFile[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  ownerId: string;
}

export interface Folder {
  id: string;
  name: string;
}

export interface ManagedFile {
    id: string;
    name: string;
    type: string; // Mime type
    size: number; // in bytes
    uploadDate: string;
    folderId: string;
}

export interface Meeting {
  id: string;
  title: string;
  agenda: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  attendeeIds: string[];
  meetLink: string | null;
}
