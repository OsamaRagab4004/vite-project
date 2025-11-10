import React, { useState, useRef } from 'react';

interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  size?: string;
  dateModified: string;
}

const Files: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>([]);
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
      // Simulate upload delay for better UX
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newFiles: FileItem[] = Array.from(uploadedFiles).map((file, index) => ({
        id: `file-${Date.now()}-${index}`,
        name: file.name,
        type: 'file' as const,
        size: formatFileSize(file.size),
        dateModified: new Date().toLocaleDateString()
      }));
      
      setFiles(prev => [...prev, ...newFiles]);
      
      // Show success message (you can replace this with a toast notification)
      console.log(`Successfully uploaded ${uploadedFiles.length} file(s)`);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
      // Reset input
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
        dateModified: new Date().toLocaleDateString()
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
    
    return 'description'; // default icon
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
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newFiles: FileItem[] = droppedFiles.map((file, index) => ({
        id: `file-${Date.now()}-${index}`,
        name: file.name,
        type: 'file' as const,
        size: formatFileSize(file.size),
        dateModified: new Date().toLocaleDateString()
      }));
      
      setFiles(prev => [...prev, ...newFiles]);
      console.log(`Successfully uploaded ${droppedFiles.length} file(s) via drag and drop`);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div 
      className={`flex flex-col h-full bg-gray-50 ${isDragging ? 'bg-green-50' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
            <span className="material-icons-outlined text-white text-xl">folder</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Files</h1>
            <p className="text-gray-500 mt-1">Manage and organize your documents, images, and other files</p>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          {files.length === 0 ? (
            /* Empty State */
            <div className="text-center py-16">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="material-icons-outlined text-green-600 text-4xl">folder_open</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Welcome to My Files
            </h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              This is your personal file storage where you can upload, organize, and manage all your documents, 
              images, and other important files. You can drag and drop files anywhere or use the upload button.
            </p>
            <div className="flex gap-3 justify-center">
              <button 
                onClick={handleUploadClick}
                disabled={isUploading}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-lg transition-colors inline-flex items-center gap-2"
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
                className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 font-medium py-3 px-6 rounded-lg transition-colors inline-flex items-center gap-2"
              >
                <span className="material-icons-outlined text-sm">create_new_folder</span>
                New Folder
              </button>
            </div>

            </div>
          ) : (
            /* Files List */
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Files & Folders</h2>
                <div className="flex gap-2">
                  <button 
                    onClick={handleUploadClick}
                    disabled={isUploading}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded-lg transition-colors inline-flex items-center gap-2"
                  >
                    {isUploading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Uploading...
                      </>
                    ) : (
                      <>
                        <span className="material-icons-outlined text-sm">upload</span>
                        Upload
                      </>
                    )}
                  </button>
                  <button 
                    onClick={() => setShowNewFolderModal(true)}
                    className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 font-medium py-2 px-4 rounded-lg transition-colors inline-flex items-center gap-2"
                  >
                    <span className="material-icons-outlined text-sm">create_new_folder</span>
                    New Folder
                  </button>
                </div>
              </div>

              {/* Files Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {files.map((item) => (
                  <div key={item.id} className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          item.type === 'folder' ? 'bg-blue-100' : 'bg-gray-100'
                        }`}>
                          <span className={`material-icons-outlined text-lg ${
                            item.type === 'folder' ? 'text-blue-600' : 'text-gray-600'
                          }`}>
                            {item.type === 'folder' ? 'folder' : getFileIcon(item.name)}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <span className="material-icons-outlined text-sm">delete</span>
                      </button>
                    </div>
                    <h3 className="font-medium text-gray-900 truncate mb-1">{item.name}</h3>
                    <div className="text-xs text-gray-500">
                      {item.size && <div>{item.size}</div>}
                      <div>Modified: {item.dateModified}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Drag Overlay */}
      {isDragging && (
        <div className="fixed inset-0 bg-green-500 bg-opacity-20 flex items-center justify-center z-40 pointer-events-none">
          <div className="bg-white rounded-lg p-8 shadow-lg border-2 border-dashed border-green-500">
            <div className="text-center">
              <span className="material-icons-outlined text-green-600 text-6xl mb-4 block">cloud_upload</span>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Drop files here</h3>
              <p className="text-gray-600">Release to upload your files</p>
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
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-w-[90vw]">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Folder</h3>
            <input
              type="text"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="Folder name"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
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
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateFolder}
                disabled={!newFolderName.trim()}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded-lg transition-colors"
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

export default Files;