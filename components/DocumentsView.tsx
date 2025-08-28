import React, { useState, useRef, useMemo, useEffect } from 'react';
import { FOLDERS, MANAGED_FILES } from '../constants';
import type { Folder, ManagedFile } from '../types';
import GoogleDocsIcon from './icons/GoogleDocsIcon';
import GoogleSheetsIcon from './icons/GoogleSheetsIcon';
import GoogleSlidesIcon from './icons/GoogleSlidesIcon';
import FileIcon from './icons/FileIcon';
import FilePreviewModal from './FilePreviewModal';

const getFileIcon = (mimeType: string) => {
    const className = "w-6 h-6";
    
    // Google Docs & Word
    if (
        mimeType.includes('wordprocessingml') || // .docx
        mimeType.includes('msword') || // .doc
        mimeType.includes('vnd.google-apps.document')
    ) {
        return <GoogleDocsIcon className={`${className} text-blue-600`} />;
    }

    // Google Sheets & Excel
    if (
        mimeType.includes('spreadsheetml') || // .xlsx
        mimeType.includes('vnd.ms-excel') || // .xls
        mimeType.includes('csv') ||
        mimeType.includes('vnd.google-apps.spreadsheet')
    ) {
        return <GoogleSheetsIcon className={`${className} text-green-600`} />;
    }

    // Google Slides & PowerPoint
    if (
        mimeType.includes('presentationml') || // .pptx
        mimeType.includes('vnd.ms-powerpoint') || // .ppt
        mimeType.includes('vnd.google-apps.presentation')
    ) {
        return <GoogleSlidesIcon className={`${className} text-yellow-500`} />;
    }

    // Fallback for all other types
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

const DocumentsView: React.FC = () => {
    const [folders, setFolders] = useState<Folder[]>(FOLDERS);
    const [files, setFiles] = useState<ManagedFile[]>(MANAGED_FILES);
    const [selectedFolderId, setSelectedFolderId] = useState<string>(FOLDERS[0]?.id || '');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFile, setSelectedFile] = useState<ManagedFile | null>(null);
    const [selectedFileIds, setSelectedFileIds] = useState<string[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const headerCheckboxRef = useRef<HTMLInputElement>(null);

    const selectedFolder = useMemo(() => folders.find(f => f.id === selectedFolderId), [folders, selectedFolderId]);
    
    const filteredFiles = useMemo(() =>
        files.filter(f =>
            f.folderId === selectedFolderId &&
            f.name.toLowerCase().includes(searchQuery.toLowerCase())
        ), [files, selectedFolderId, searchQuery]);

    useEffect(() => {
        if (headerCheckboxRef.current) {
            const numSelected = selectedFileIds.length;
            const numVisible = filteredFiles.length;
            headerCheckboxRef.current.checked = numSelected > 0 && numSelected === numVisible;
            headerCheckboxRef.current.indeterminate = numSelected > 0 && numSelected < numVisible;
        }
    }, [selectedFileIds, filteredFiles]);

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const uploadedFiles = event.target.files;
        if (!uploadedFiles || !selectedFolderId) return;

        const newFiles: ManagedFile[] = Array.from(uploadedFiles).map(file => ({
            id: `file-${Date.now()}-${Math.random()}`,
            name: file.name,
            type: file.type,
            size: file.size,
            uploadDate: new Date().toISOString(),
            folderId: selectedFolderId,
        }));
        
        setFiles(prev => [...prev, ...newFiles]);
    };
    
    const handlePreviewFile = (file: ManagedFile) => {
        setSelectedFile(file);
    };

    const handleClosePreview = () => {
        setSelectedFile(null);
    };
    
    const handleDeleteFile = (fileId: string) => {
        if (window.confirm('Are you sure you want to delete this file?')) {
            setFiles(prev => prev.filter(f => f.id !== fileId));
            if (selectedFile && selectedFile.id === fileId) {
                handleClosePreview();
            }
        }
    };

    const handleCreateFolder = () => {
        const folderName = window.prompt('Enter new folder name:');
        if (folderName && folderName.trim() !== '') {
            const trimmedName = folderName.trim();
            if (folders.some(f => f.name.toLowerCase() === trimmedName.toLowerCase())) {
                alert('A folder with this name already exists.');
                return;
            }

            const newFolder: Folder = {
                id: `folder-${Date.now()}`,
                name: trimmedName,
            };
            setFolders(prev => [...prev, newFolder]);
            setSelectedFolderId(newFolder.id);
        }
    };

    const handleSelectFile = (fileId: string) => {
        setSelectedFileIds(prev =>
            prev.includes(fileId)
                ? prev.filter(id => id !== fileId)
                : [...prev, fileId]
        );
    };

    const handleSelectAll = () => {
        if (selectedFileIds.length === filteredFiles.length) {
            setSelectedFileIds([]);
        } else {
            setSelectedFileIds(filteredFiles.map(f => f.id));
        }
    };

    const handleBulkDelete = () => {
        if (window.confirm(`Are you sure you want to delete ${selectedFileIds.length} files?`)) {
            setFiles(prev => prev.filter(f => !selectedFileIds.includes(f.id)));
            setSelectedFileIds([]);
        }
    };

    const handleBulkDownload = () => {
        alert(`Simulating download of ${selectedFileIds.length} files. Check console for details.`);
        console.log("Files to download:", selectedFileIds);
    };

    return (
        <>
            <div className="flex h-full bg-white rounded-lg shadow-md">
                {/* Folder Sidebar */}
                <aside className="w-1/4 border-r border-gray-200 p-4 flex flex-col">
                    <h2 className="text-lg font-bold text-gray-800 mb-4">Folders</h2>
                    <ul className="space-y-1 flex-grow">
                        {folders.map(folder => (
                            <li key={folder.id} 
                                onClick={() => {
                                    setSelectedFolderId(folder.id);
                                    setSearchQuery('');
                                    setSelectedFileIds([]);
                                }}
                                className={`flex items-center p-2 rounded-md cursor-pointer ${selectedFolderId === folder.id ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                                <span className="material-icons mr-3">{selectedFolderId === folder.id ? 'folder_open' : 'folder'}</span>
                                <span className="font-medium text-sm">{folder.name}</span>
                            </li>
                        ))}
                    </ul>
                    <button 
                        onClick={handleCreateFolder}
                        className="w-full mt-4 flex items-center justify-center py-2 px-4 border border-dashed border-gray-400 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                    >
                        <span className="material-icons mr-2">create_new_folder</span>
                        New Folder
                    </button>
                </aside>
                
                {/* Main Content */}
                <main className="w-3/4 p-6 flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-2xl font-bold text-gray-900">{selectedFolder?.name || 'Documents'}</h1>
                        {selectedFileIds.length > 0 ? (
                            <div className="flex items-center space-x-3">
                                <span className="text-sm font-semibold text-gray-700">{selectedFileIds.length} selected</span>
                                <button onClick={handleBulkDownload} className="flex items-center justify-center py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                    <span className="material-icons mr-2 text-base">download</span>
                                    Download
                                </button>
                                <button onClick={handleBulkDelete} className="flex items-center justify-center py-2 px-3 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-danger hover:bg-red-700">
                                    <span className="material-icons mr-2 text-base">delete</span>
                                    Delete
                                </button>
                                <button onClick={() => setSelectedFileIds([])} className="p-2 rounded-full hover:bg-gray-100 text-gray-500" title="Clear selection">
                                    <span className="material-icons">close</span>
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <div className="relative">
                                    <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                                    <input
                                        type="text"
                                        placeholder="Search in this folder..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                                <button onClick={() => fileInputRef.current?.click()} className="flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark">
                                    <span className="material-icons mr-2">upload_file</span>
                                    Upload File
                                </button>
                            </div>
                        )}
                        <input type="file" multiple ref={fileInputRef} onChange={handleFileUpload} className="hidden" />
                    </div>
                    <div className="flex-grow overflow-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3">
                                        <input
                                            ref={headerCheckboxRef}
                                            type="checkbox"
                                            onChange={handleSelectAll}
                                            className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary"
                                        />
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Added</th>
                                    <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredFiles.map(file => (
                                    <tr key={file.id} className={`transition-colors duration-150 ${selectedFileIds.includes(file.id) ? 'bg-blue-50' : 'hover:bg-gray-50'}`}>
                                        <td className="px-6 py-4">
                                            <input
                                                type="checkbox"
                                                checked={selectedFileIds.includes(file.id)}
                                                onChange={() => handleSelectFile(file.id)}
                                                className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary"
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                {getFileIcon(file.type)}
                                                <div className="ml-4">
                                                    <button 
                                                        onClick={() => handlePreviewFile(file)}
                                                        className="text-sm font-medium text-gray-900 text-left hover:text-primary hover:underline focus:outline-none"
                                                    >
                                                        {file.name}
                                                    </button>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{file.type}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatBytes(file.size)}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(file.uploadDate).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <a href="#" className="text-primary hover:text-primary-dark mr-4"><span className="material-icons text-base">download</span></a>
                                            <button onClick={() => handleDeleteFile(file.id)} className="text-danger hover:text-red-700"><span className="material-icons text-base">delete</span></button>
                                        </td>
                                    </tr>
                                ))}
                                {filteredFiles.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="text-center py-10 text-gray-500">
                                            {searchQuery ? (
                                                <>
                                                    <span className="material-icons text-4xl mb-2">search_off</span>
                                                    <p>No files found for "{searchQuery}".</p>
                                                    <p className="text-sm">Try a different search term.</p>
                                                </>
                                            ) : (
                                                <>
                                                    <span className="material-icons text-4xl mb-2">cloud_off</span>
                                                    <p>This folder is empty.</p>
                                                    <p className="text-sm">Upload files to get started.</p>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </main>
            </div>
            <FilePreviewModal
                isOpen={!!selectedFile}
                onClose={handleClosePreview}
                onDelete={handleDeleteFile}
                file={selectedFile}
            />
        </>
    );
};

export default DocumentsView;