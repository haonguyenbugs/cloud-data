import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { FileText, Image, Video, Music, Archive, MoreVertical, Download, Share2, Trash2, Search, FolderOpen, Clock } from 'lucide-react';
import { useState } from 'react';

export function Files() {
  const [searchQuery, setSearchQuery] = useState('');

  const folders = [
    { id: 1, name: 'Documents', files: 145, size: '28.5 GB', color: 'bg-blue-500' },
    { id: 2, name: 'Images', files: 892, size: '24.3 GB', color: 'bg-purple-500' },
    { id: 3, name: 'Videos', files: 34, size: '18.7 GB', color: 'bg-pink-500' },
    { id: 4, name: 'Projects', files: 67, size: '12.4 GB', color: 'bg-cyan-500' },
  ];

  const recentFiles = [
    { id: 1, name: 'Q1-Financial-Report.pdf', type: 'PDF', size: '2.4 MB', modified: '2 hours ago', icon: FileText, color: 'text-red-500' },
    { id: 2, name: 'team-photo-2024.jpg', type: 'Image', size: '4.8 MB', modified: '5 hours ago', icon: Image, color: 'text-purple-500' },
    { id: 3, name: 'product-demo.mp4', type: 'Video', size: '125 MB', modified: '1 day ago', icon: Video, color: 'text-blue-500' },
    { id: 4, name: 'project-backup.zip', type: 'Archive', size: '856 MB', modified: '2 days ago', icon: Archive, color: 'text-yellow-500' },
    { id: 5, name: 'presentation-draft.pptx', type: 'PowerPoint', size: '12.3 MB', modified: '3 days ago', icon: FileText, color: 'text-orange-500' },
    { id: 6, name: 'meeting-recording.mp3', type: 'Audio', size: '45.2 MB', modified: '4 days ago', icon: Music, color: 'text-green-500' },
    { id: 7, name: 'design-mockup.fig', type: 'Figma', size: '8.7 MB', modified: '5 days ago', icon: FileText, color: 'text-purple-500' },
    { id: 8, name: 'database-export.csv', type: 'CSV', size: '3.2 MB', modified: '1 week ago', icon: FileText, color: 'text-cyan-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Files</h2>
          <p className="text-gray-600 mt-1">Browse and manage your cloud files</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white">
          Upload Files
        </Button>
      </div>

      {/* Search */}
      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search files and folders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </Card>

      {/* Folders Grid */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4">Folders</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {folders.map((folder) => (
            <Card key={folder.id} className="p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${folder.color} bg-opacity-10 rounded-xl flex items-center justify-center`}>
                  <FolderOpen className={`w-6 h-6 ${folder.color.replace('bg-', 'text-')}`} />
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreVertical className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                </button>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">{folder.name}</h4>
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>{folder.files} files</span>
                <span>{folder.size}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Files */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <Clock className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-bold text-gray-900">Recent Files</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Name</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm hidden md:table-cell">Type</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm hidden sm:table-cell">Size</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm hidden lg:table-cell">Modified</th>
                <th className="text-right py-3 px-4 font-medium text-gray-600 text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentFiles.map((file) => {
                const Icon = file.icon;
                return (
                  <tr key={file.id} className="border-b border-gray-100 hover:bg-gray-50 group">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center ${file.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-gray-900 truncate">{file.name}</p>
                          <p className="text-sm text-gray-500 md:hidden">{file.type} • {file.size}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-gray-600 hidden md:table-cell">{file.type}</td>
                    <td className="py-4 px-4 text-gray-600 hidden sm:table-cell">{file.size}</td>
                    <td className="py-4 px-4 text-gray-600 hidden lg:table-cell">{file.modified}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Share2 className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
