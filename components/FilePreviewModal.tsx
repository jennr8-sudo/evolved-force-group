import React from 'react';
import type { ManagedFile } from '../types';
import GoogleDocsIcon from './icons/GoogleDocsIcon';
import GoogleSheetsIcon from './icons/GoogleSheetsIcon';
import GoogleSlidesIcon from './icons/GoogleSlidesIcon';
import FileIcon from './icons/FileIcon';

interface FilePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDelete: (fileId: string) => void;
  file: ManagedFile | null;
}

const getLargeFileIcon = (mimeType: string) => {
    const className = "w-24 h-24";
    if (mimeType.includes('word')) return <GoogleDocsIcon className={`${className} text-blue-600`} />;
    if (mimeType.includes('sheet') || mimeType.includes('csv')) return <GoogleSheetsIcon className={`${className} text-green-600`} />;
    if (mimeType.includes('presentation')) return <GoogleSlidesIcon className={`${className} text-yellow-500`} />;
    if (mimeType.startsWith('image/')) return <span className="material-icons text-purple-500 text-8xl">image</span>;
    if (mimeType.includes('pdf')) return <span className="material-icons text-red-500 text-8xl">picture_as_pdf</span>;
    return <FileIcon className={`${className} text-gray-500`} />;
};

const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

const FilePreviewModal: React.FC<FilePreviewModalProps> = ({ isOpen, onClose, onDelete, file }) => {
  if (!isOpen || !file) {
    return null;
  }

  const handleDelete = () => {
    onDelete(file.id);
  };

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4" 
        onClick={onClose}
        aria-modal="true" 
        role="dialog"
    >
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-full max-h-[80vh] flex flex-col" 
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800 truncate pr-4">{file.name}</h2>
          <button onClick={onClose} className="p-2 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-800">
            <span className="material-icons">close</span>
          </button>
        </header>
        <main className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 p-6 overflow-hidden">
          <div className="md:col-span-2 bg-gray-100 rounded-lg h-full flex flex-col items-center justify-center p-8 text-center">
            {getLargeFileIcon(file.type)}
            <p className="mt-6 text-xl font-semibold text-gray-700">Preview Not Available</p>
            <p className="text-sm text-gray-500 mt-1">Live file preview is not supported in this simulation.</p>
          </div>
          <div className="md:col-span-1 flex flex-col space-y-6">
            <h3 className="text-xl font-semibold text-gray-900 border-b pb-2">File Details</h3>
            <div className="space-y-3 text-sm">
                <div>
                    <p className="text-gray-500 font-medium">Name</p>
                    <p className="text-gray-800 break-words">{file.name}</p>
                </div>
                <div>
                    <p className="text-gray-500 font-medium">File Type</p>
                    <p className="text-gray-800">{file.type}</p>
                </div>
                <div>
                    <p className="text-gray-500 font-medium">File Size</p>
                    <p className="text-gray-800">{formatBytes(file.size)}</p>
                </div>
                <div>
                    <p className="text-gray-500 font-medium">Date Added</p>
                    <p className="text-gray-800">{new Date(file.uploadDate).toLocaleString()}</p>
                </div>
            </div>
            <div className="mt-auto pt-6 space-y-3">
                 <button className="w-full flex items-center justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark">
                    <span className="material-icons mr-2">download</span>
                    Download
                </button>
                <button 
                    onClick={handleDelete}
                    className="w-full flex items-center justify-center py-2.5 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-danger bg-white hover:bg-red-50"
                >
                    <span className="material-icons mr-2">delete</span>
                    Delete File
                </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default FilePreviewModal;
