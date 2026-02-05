import { Card } from './ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity as ActivityIcon, Upload, Download, Share2, Trash2, Eye } from 'lucide-react';

export function Activity() {
  const activityData = [
    { date: 'Mon', uploads: 12, downloads: 28, views: 45 },
    { date: 'Tue', uploads: 19, downloads: 35, views: 52 },
    { date: 'Wed', uploads: 15, downloads: 42, views: 68 },
    { date: 'Thu', uploads: 28, downloads: 38, views: 71 },
    { date: 'Fri', uploads: 35, downloads: 55, views: 89 },
    { date: 'Sat', uploads: 22, downloads: 31, views: 54 },
    { date: 'Sun', uploads: 18, downloads: 26, views: 42 },
  ];

  const recentActivities = [
    { id: 1, user: 'John Doe', action: 'uploaded', file: 'quarterly-report.pdf', time: '5 minutes ago', icon: Upload, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 2, user: 'Sarah Smith', action: 'downloaded', file: 'client-presentation.pptx', time: '12 minutes ago', icon: Download, color: 'text-cyan-500', bg: 'bg-cyan-50' },
    { id: 3, user: 'Mike Johnson', action: 'shared', file: 'project-timeline.xlsx', time: '25 minutes ago', icon: Share2, color: 'text-purple-500', bg: 'bg-purple-50' },
    { id: 4, user: 'Emma Wilson', action: 'viewed', file: 'design-mockups.fig', time: '1 hour ago', icon: Eye, color: 'text-green-500', bg: 'bg-green-50' },
    { id: 5, user: 'David Brown', action: 'deleted', file: 'old-backup.zip', time: '2 hours ago', icon: Trash2, color: 'text-red-500', bg: 'bg-red-50' },
    { id: 6, user: 'Lisa Anderson', action: 'uploaded', file: 'team-photo-2024.jpg', time: '3 hours ago', icon: Upload, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 7, user: 'Tom Wilson', action: 'downloaded', file: 'company-policy.pdf', time: '4 hours ago', icon: Download, color: 'text-cyan-500', bg: 'bg-cyan-50' },
    { id: 8, user: 'Amy Chen', action: 'shared', file: 'marketing-strategy.docx', time: '5 hours ago', icon: Share2, color: 'text-purple-500', bg: 'bg-purple-50' },
  ];

  const stats = [
    { label: 'Total Activities', value: '1,847', change: '+12.5%', icon: ActivityIcon, color: 'from-blue-500 to-cyan-400' },
    { label: 'Uploads', value: '456', change: '+8.2%', icon: Upload, color: 'from-green-500 to-emerald-400' },
    { label: 'Downloads', value: '892', change: '+15.3%', icon: Download, color: 'from-purple-500 to-pink-500' },
    { label: 'Shares', value: '234', change: '+6.7%', icon: Share2, color: 'from-orange-500 to-amber-400' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Activity Log</h2>
        <p className="text-gray-600 mt-1">Monitor all activities across your cloud storage</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6">
              <div className="flex items-start justify-between mb-3">
                <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-green-600 mt-1">{stat.change} from last week</p>
            </Card>
          );
        })}
      </div>

      {/* Activity Chart */}
      <Card className="p-6">
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-900">Weekly Activity Trend</h3>
          <p className="text-sm text-gray-600">Activity overview for the past 7 days</p>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={activityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip />
            <Line type="monotone" dataKey="uploads" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 4 }} name="Uploads" />
            <Line type="monotone" dataKey="downloads" stroke="#06b6d4" strokeWidth={2} dot={{ fill: '#06b6d4', r: 4 }} name="Downloads" />
            <Line type="monotone" dataKey="views" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6', r: 4 }} name="Views" />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Activity Feed */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Recent Activity</h3>
        <div className="space-y-4">
          {recentActivities.map((activity) => {
            const Icon = activity.icon;
            return (
              <div key={activity.id} className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`w-10 h-10 rounded-full ${activity.bg} flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-5 h-5 ${activity.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900">
                    <span className="font-medium">{activity.user}</span>
                    {' '}<span className="text-gray-600">{activity.action}</span>
                    {' '}<span className="font-medium">{activity.file}</span>
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
