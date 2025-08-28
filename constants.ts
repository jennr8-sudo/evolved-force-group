import type { User, Project, Task, GoogleFile, Folder, ManagedFile, Meeting } from './types';

export const USERS: User[] = [
  { id: 'u1', name: 'Alice Johnson', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', email: 'alice@example.com' },
  { id: 'u2', name: 'Bob Williams', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026705d', email: 'bob@example.com' },
  { id: 'u3', name: 'Charlie Brown', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026706d', email: 'charlie@example.com' },
  { id: 'u4', name: 'Diana Miller', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026707d', email: 'diana@example.com' },
];

export const PROJECTS: Project[] = [
  { id: 'p1', name: 'Q3 Marketing Campaign', description: 'Launch campaign for the new product line.', ownerId: 'u1' },
  { id: 'p2', name: 'Website Redesign', description: 'Complete overhaul of the company website.', ownerId: 'u2' },
];

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
const nextWeek = new Date();
nextWeek.setDate(nextWeek.getDate() + 7);
const twoWeeks = new Date();
twoWeeks.setDate(twoWeeks.getDate() + 14);
const inThreeDays = new Date();
inThreeDays.setDate(inThreeDays.getDate() + 3);
const nextMonth = new Date();
nextMonth.setMonth(nextMonth.getMonth() + 1);

const formatDate = (date: Date) => date.toISOString().split('T')[0];


export const TASKS: Task[] = [
  // Project 1 Tasks
  {
    id: 't1', projectId: 'p1', title: 'Draft campaign brief', description: 'Outline goals, target audience, and messaging.', status: 'Done', assigneeId: 'u1', dueDate: formatDate(new Date()), attachments: [
      { id: 'f1', name: 'Campaign Brief Draft', type: 'doc', url: '#' }
    ]
  },
  {
    id: 't2', projectId: 'p1', title: 'Design social media assets', description: 'Create visuals for Instagram, Facebook, and Twitter.', status: 'In Progress', assigneeId: 'u3', dueDate: formatDate(tomorrow), attachments: [
      { id: 'f2', name: 'Asset Inspiration', type: 'slide', url: '#' }
    ]
  },
  {
    id: 't3', projectId: 'p1', title: 'Develop landing page copy', description: 'Write compelling copy for the new landing page.', status: 'In Review', assigneeId: 'u4', dueDate: formatDate(inThreeDays), attachments: []
  },
  {
    id: 't4', projectId: 'p1', title: 'Set up ad spend budget', description: 'Finalize the budget allocation across platforms.', status: 'To Do', assigneeId: 'u1', dueDate: formatDate(nextWeek), attachments: [
      { id: 'f3', name: 'Budget Spreadsheet', type: 'sheet', url: '#' }
    ]
  },
  // Project 2 Tasks
  {
    id: 't5', projectId: 'p2', title: 'User research and personas', description: 'Define key user personas for the new website.', status: 'Done', assigneeId: 'u4', dueDate: formatDate(new Date()), attachments: [
      { id: 'f4', name: 'User Persona Doc', type: 'doc', url: '#' }
    ]
  },
  {
    id: 't6', projectId: 'p2', title: 'Create wireframes for homepage', description: 'Low-fidelity mockups of the main page layout.', status: 'In Progress', assigneeId: 'u2', dueDate: formatDate(tomorrow), attachments: [
      { id: 'f5', name: 'Homepage Wireframes', type: 'drive', url: '#' }
    ]
  },
  // FIX: The `dueDate` property for task 't7' was a Date object, but the Task interface requires a string. The `formatDate` function is used here to convert the `twoWeeks` Date object into a string, ensuring type consistency.
  {
    id: 't7', projectId: 'p2', title: 'Prototype mobile navigation', description: 'Interactive prototype for the mobile menu.', status: 'To Do', assigneeId: 'u3', dueDate: formatDate(twoWeeks), attachments: []
  },
  {
    id: 't8', projectId: 'p2', title: 'Plan content migration strategy', description: 'Document how to move existing content.', status: 'To Do', assigneeId: 'u2', dueDate: formatDate(nextMonth), attachments: [
        { id: 'f6', name: 'Migration Plan', type: 'sheet', url: '#' }
    ]
  }
];

export const MEETINGS: Meeting[] = [
  {
    id: 'm1',
    title: 'Q3 Marketing Sync',
    agenda: '- Review campaign progress\n- Discuss upcoming initiatives\n- Finalize budget allocation',
    date: formatDate(inThreeDays),
    startTime: '10:00',
    endTime: '11:00',
    attendeeIds: ['u1', 'u3', 'u4'],
    meetLink: 'https://meet.google.com/xyz-abcd-efg'
  },
  {
    id: 'm2',
    title: 'Website Redesign Kick-off',
    agenda: '- Introductions\n- Project goals and scope\n- Timeline and milestones',
    date: formatDate(nextWeek),
    startTime: '14:00',
    endTime: '15:30',
    attendeeIds: ['u2', 'u3', 'u4'],
    meetLink: 'https://meet.google.com/pqr-stuv-wxy'
  }
];


export const TASK_STATUSES: ['To Do', 'In Progress', 'In Review', 'Done'] = ['To Do', 'In Progress', 'In Review', 'Done'];


export const FOLDERS: Folder[] = [
    { id: 'folder-1', name: 'Project Briefs' },
    { id: 'folder-2', name: 'Marketing Assets' },
    { id: 'folder-3', name: 'Team Offsite Planning' },
    { id: 'folder-4', name: 'Invoices' },
];

export const MANAGED_FILES: ManagedFile[] = [
    { id: 'file-1', name: 'Q3_Campaign_Brief_v2.pdf', type: 'application/pdf', size: 1258291, uploadDate: '2023-10-26T10:00:00Z', folderId: 'folder-1' },
    { id: 'file-2', name: 'Website_Redesign_Wireframes.png', type: 'image/png', size: 3145728, uploadDate: '2023-10-25T14:30:00Z', folderId: 'folder-1' },
    { id: 'file-3', name: 'Social_Media_Banner_Ad.jpg', type: 'image/jpeg', size: 819200, uploadDate: '2023-10-27T09:15:00Z', folderId: 'folder-2' },
    { id: 'file-4', name: 'Product_Launch_Logo.svg', type: 'image/svg+xml', size: 51200, uploadDate: '2023-10-27T11:00:00Z', folderId: 'folder-2' },
    { id: 'file-5', name: 'Offsite_Agenda.docx', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', size: 25600, uploadDate: '2023-10-24T16:45:00Z', folderId: 'folder-3' },
];
