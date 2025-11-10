import React, { useState, useRef } from 'react';

interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  size?: string;
  dateModified: string;
  sharedBy?: {
    name: string;
    avatar: string;
  };
}

const RoomFiles: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>([
    {
      id: 'shared-1',
      name: 'Project Guidelines.pdf',
      type: 'file',
      size: '2.4 MB',
      dateModified: '2 days ago',
      sharedBy: { name: 'Sarah Chen', avatar: '👩‍💼' }
    },
    {
      id: 'shared-2',
      name: 'Meeting Notes',
      type: 'folder',
      dateModified: '1 week ago',
      sharedBy: { name: 'Room Admin', avatar: '👑' }
    },
    {
      id: 'shared-3',
      name: 'Design Assets.zip',
      type: 'file',
      size: '15.7 MB',
      dateModified: '3 days ago',
      sharedBy: { name: 'Alex Rodriguez', avatar: '🎨' }
    }
  ]);
  const [showNewFolderModal, setShowNewFolderModal] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = event.target.files;
    if (!uploadedFiles || uploadedFiles.length === 0) return;
    
    setIsUploading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newFiles: FileItem[] = Array.from(uploadedFiles).map((file, index) => ({
        id: `file-${Date.now()}-${index}`,
        name: file.name,
        type: 'file' as const,
        size: formatFileSize(file.size),
        dateModified: 'Just now',
        sharedBy: { name: 'You', avatar: '👤' }
      }));
      
      setFiles(prev => [...prev, ...newFiles]);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
      if (event.target) {
        event.target.value = '';
      }
    }
  };

  const handleCreateFolder = () => {
    if (newFolderName.trim()) {
      const newFolder: FileItem = {
        id: `folder-${Date.now()}`,
        name: newFolderName.trim(),
        type: 'folder',
        dateModified: 'Just now',
        sharedBy: { name: 'You', avatar: '👤' }
      };
      setFiles(prev => [...prev, newFolder]);
      setNewFolderName('');
      setShowNewFolderModal(false);
    }
  };

  const handleDeleteItem = (id: string) => {
    setFiles(prev => prev.filter(item => item.id !== id));
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (fileName: string): string => {
    const extension = fileName.toLowerCase().split('.').pop() || '';
    const imageTypes = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'svg', 'webp'];
    const videoTypes = ['mp4', 'avi', 'mov', 'wmv', 'flv', 'webm'];
    const audioTypes = ['mp3', 'wav', 'flac', 'aac', 'ogg'];
    const documentTypes = ['pdf', 'doc', 'docx', 'txt', 'rtf'];
    const spreadsheetTypes = ['xls', 'xlsx', 'csv'];
    const presentationTypes = ['ppt', 'pptx'];
    const codeTypes = ['js', 'ts', 'html', 'css', 'py', 'java', 'cpp', 'c', 'php'];

    if (imageTypes.includes(extension)) return 'image';
    if (videoTypes.includes(extension)) return 'movie';
    if (audioTypes.includes(extension)) return 'audiotrack';
    if (documentTypes.includes(extension)) return 'description';
    if (spreadsheetTypes.includes(extension)) return 'table_chart';
    if (presentationTypes.includes(extension)) return 'slideshow';
    if (codeTypes.includes(extension)) return 'code';
    
    return 'description';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFiles = Array.from(e.dataTransfer.files);
    if (droppedFiles.length === 0) return;
    
    setIsUploading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newFiles: FileItem[] = droppedFiles.map((file, index) => ({
        id: `file-${Date.now()}-${index}`,
        name: file.name,
        type: 'file' as const,
        size: formatFileSize(file.size),
        dateModified: 'Just now',
        sharedBy: { name: 'You', avatar: '👤' }
      }));
      
      setFiles(prev => [...prev, ...newFiles]);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div 
      className={`flex flex-col h-full bg-slate-50 dark:bg-slate-900 ${isDragging ? 'bg-primary/5 dark:bg-primary/10' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-6 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
            <span className="material-icons-outlined text-white text-xl">folder</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Room Files</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Share and collaborate on documents, images, and other files</p>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {/* Action Bar */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Shared Files & Folders ({files.length})
            </h2>
            <div className="flex gap-2">
              <button 
                onClick={handleUploadClick}
                disabled={isUploading}
                className="bg-primary hover:bg-primary/90 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded-lg transition-colors inline-flex items-center gap-2"
              >
                {isUploading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Uploading...
                  </>
                ) : (
                  <>
                    <span className="material-icons-outlined text-sm">upload</span>
                    Upload Files
                  </>
                )}
              </button>
              <button 
                onClick={() => setShowNewFolderModal(true)}
                className="bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600 font-medium py-2 px-4 rounded-lg transition-colors inline-flex items-center gap-2"
              >
                <span className="material-icons-outlined text-sm">create_new_folder</span>
                New Folder
              </button>
            </div>
          </div>

          {/* Files Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {files.map((item) => (
              <div key={item.id} className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-4 hover:shadow-md dark:hover:shadow-slate-900/20 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      item.type === 'folder' 
                        ? 'bg-primary/10 dark:bg-primary/20' 
                        : 'bg-slate-100 dark:bg-slate-700'
                    }`}>
                      <span className={`material-icons-outlined text-xl ${
                        item.type === 'folder' 
                          ? 'text-primary' 
                          : 'text-slate-600 dark:text-slate-400'
                      }`}>
                        {item.type === 'folder' ? 'folder' : getFileIcon(item.name)}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteItem(item.id)}
                    className="opacity-0 group-hover:opacity-100 text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 transition-all"
                  >
                    <span className="material-icons-outlined text-sm">delete</span>
                  </button>
                </div>
                
                <h3 className="font-medium text-slate-900 dark:text-white truncate mb-2" title={item.name}>
                  {item.name}
                </h3>
                
                <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1">
                  {item.size && <div className="flex items-center gap-1">
                    <span className="material-icons-outlined text-xs">storage</span>
                    {item.size}
                  </div>}
                  
                  <div className="flex items-center gap-1">
                    <span className="material-icons-outlined text-xs">schedule</span>
                    {item.dateModified}
                  </div>
                  
                  {item.sharedBy && (
                    <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-200 dark:border-slate-600">
                      <span className="text-sm">{item.sharedBy.avatar}</span>
                      <span className="text-xs">
                        {item.sharedBy.name === 'You' ? 'Shared by you' : `Shared by ${item.sharedBy.name}`}
                      </span>
                    </div>
                  )}
                </div>
                
                {/* File Actions */}
                <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700 flex gap-2">
                  <button className="flex-1 text-xs bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 py-2 px-3 rounded-md transition-colors flex items-center justify-center gap-1">
                    <span className="material-icons-outlined text-sm">download</span>
                    Download
                  </button>
                  <button className="flex-1 text-xs bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 py-2 px-3 rounded-md transition-colors flex items-center justify-center gap-1">
                    <span className="material-icons-outlined text-sm">share</span>
                    Share
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State for no files */}
          {files.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="material-icons-outlined text-primary text-4xl">folder_open</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                No files shared yet
              </h3>
              <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md mx-auto">
                Start collaborating by uploading files to share with room members. You can drag and drop files anywhere or use the upload button.
              </p>
              <div className="flex gap-3 justify-center">
                <button 
                  onClick={handleUploadClick}
                  disabled={isUploading}
                  className="bg-primary hover:bg-primary/90 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-lg transition-colors inline-flex items-center gap-2"
                >
                  {isUploading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Uploading...
                    </>
                  ) : (
                    <>
                      <span className="material-icons-outlined text-sm">upload</span>
                      Upload Files
                    </>
                  )}
                </button>
                <button 
                  onClick={() => setShowNewFolderModal(true)}
                  className="bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600 font-medium py-3 px-6 rounded-lg transition-colors inline-flex items-center gap-2"
                >
                  <span className="material-icons-outlined text-sm">create_new_folder</span>
                  New Folder
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Drag Overlay */}
      {isDragging && (
        <div className="fixed inset-0 bg-primary/20 dark:bg-primary/30 flex items-center justify-center z-40 pointer-events-none">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-8 shadow-lg border-2 border-dashed border-primary">
            <div className="text-center">
              <span className="material-icons-outlined text-primary text-6xl mb-4 block">cloud_upload</span>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Drop files here</h3>
              <p className="text-slate-600 dark:text-slate-400">Release to share with room members</p>
            </div>
          </div>
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        onChange={handleFileUpload}
        className="hidden"
        accept="*/*"
      />

      {/* New Folder Modal */}
      {showNewFolderModal && (
        <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 w-96 max-w-[90vw] border border-slate-200 dark:border-slate-700">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Create New Folder</h3>
            <input
              type="text"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="Folder name"
              className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleCreateFolder();
                } else if (e.key === 'Escape') {
                  setShowNewFolderModal(false);
                  setNewFolderName('');
                }
              }}
              autoFocus
            />
            <div className="flex gap-3 mt-6 justify-end">
              <button
                onClick={() => {
                  setShowNewFolderModal(false);
                  setNewFolderName('');
                }}
                className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateFolder}
                disabled={!newFolderName.trim()}
                className="bg-primary hover:bg-primary/90 disabled:bg-slate-300 dark:disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded-lg transition-colors"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoomFiles;