import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { HardDrive, Trash2, Archive, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';

export function Storage() {
  const storageInfo = {
    total: 100,
    used: 85.2,
    available: 14.8,
  };

  const storageBreakdown = [
    { name: 'Documents', size: 28.5, color: 'bg-blue-500', percentage: 28.5 },
    { name: 'Images', size: 24.3, color: 'bg-purple-500', percentage: 24.3 },
    { name: 'Videos', size: 18.7, color: 'bg-pink-500', percentage: 18.7 },
    { name: 'Archives', size: 9.4, color: 'bg-cyan-500', percentage: 9.4 },
    { name: 'Others', size: 4.3, color: 'bg-gray-500', percentage: 4.3 },
  ];

  const largeFiles = [
    { id: 1, name: 'project-video-final.mp4', size: '2.4 GB', type: 'Video', date: '2024-02-01' },
    { id: 2, name: 'database-backup-jan.zip', size: '1.8 GB', type: 'Archive', date: '2024-01-28' },
    { id: 3, name: 'design-assets-collection.zip', size: '1.2 GB', type: 'Archive', date: '2024-01-25' },
    { id: 4, name: 'company-presentation.pptx', size: '980 MB', type: 'Document', date: '2024-01-22' },
    { id: 5, name: 'photo-library-2024.zip', size: '850 MB', type: 'Archive', date: '2024-01-20' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Storage Management</h2>
        <p className="text-gray-600 mt-1">Monitor and manage your cloud storage usage</p>
      </div>

      {/* Storage Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg">
              <HardDrive className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Storage Overview</h3>
              <p className="text-sm text-gray-600">Total capacity and usage</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-gray-900">{storageInfo.used} GB</span>
              <span className="text-gray-600">of {storageInfo.total} GB used</span>
            </div>
            
            <Progress value={storageInfo.used} className="h-4" />
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Used Space</p>
                <p className="text-2xl font-bold text-blue-600">{storageInfo.used} GB</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Available Space</p>
                <p className="text-2xl font-bold text-green-600">{storageInfo.available} GB</p>
              </div>
            </div>

            {storageInfo.used > 80 && (
              <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-amber-900">Storage Almost Full</p>
                  <p className="text-sm text-amber-700 mt-1">
                    You're using {storageInfo.used}% of your storage. Consider upgrading your plan or cleaning up old files.
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Button className="w-full justify-start gap-3" variant="outline">
              <Trash2 className="w-4 h-4" />
              Clean Up Files
            </Button>
            <Button className="w-full justify-start gap-3" variant="outline">
              <Archive className="w-4 h-4" />
              Archive Old Data
            </Button>
            <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white">
              Upgrade Storage
            </Button>
          </div>

          <div className="mt-6 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200">
            <p className="font-medium text-gray-900 mb-2">Pro Plan</p>
            <p className="text-2xl font-bold text-purple-600 mb-1">500 GB</p>
            <p className="text-sm text-gray-600 mb-3">$9.99/month</p>
            <Button className="w-full" size="sm">Learn More</Button>
          </div>
        </Card>
      </div>

      {/* Storage Breakdown */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Storage Breakdown by Type</h3>
        <div className="space-y-6">
          {storageBreakdown.map((item, index) => (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 ${item.color} rounded`} />
                  <span className="font-medium text-gray-900">{item.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">{item.size} GB</span>
                  <span className="text-sm font-medium text-gray-900 w-12 text-right">{item.percentage}%</span>
                </div>
              </div>
              <Progress value={item.percentage} className="h-2" />
            </div>
          ))}
        </div>
      </Card>

      {/* Large Files */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Largest Files</h3>
            <p className="text-sm text-gray-600">Files taking up the most space</p>
          </div>
          <Button variant="outline" size="sm">View All</Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">File Name</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Type</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Size</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Date</th>
                <th className="text-right py-3 px-4 font-medium text-gray-600 text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {largeFiles.map((file) => (
                <tr key={file.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <p className="font-medium text-gray-900">{file.name}</p>
                  </td>
                  <td className="py-4 px-4 text-gray-600">{file.type}</td>
                  <td className="py-4 px-4 font-medium text-gray-900">{file.size}</td>
                  <td className="py-4 px-4 text-gray-600">{file.date}</td>
                  <td className="py-4 px-4 text-right">
                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
