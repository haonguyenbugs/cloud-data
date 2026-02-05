import { Card } from './ui/card';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Cloud, HardDrive, Users, TrendingUp, Download, Upload, FolderOpen, File } from 'lucide-react';

export function Dashboard() {
  // Mock data for charts
  const storageData = [
    { month: 'Jan', storage: 45, bandwidth: 32 },
    { month: 'Feb', storage: 52, bandwidth: 38 },
    { month: 'Mar', storage: 61, bandwidth: 45 },
    { month: 'Apr', storage: 68, bandwidth: 52 },
    { month: 'May', storage: 75, bandwidth: 61 },
    { month: 'Jun', storage: 85, bandwidth: 68 },
  ];

  const fileTypeData = [
    { name: 'Documents', value: 35, color: '#3b82f6' },
    { name: 'Images', value: 28, color: '#8b5cf6' },
    { name: 'Videos', value: 20, color: '#ec4899' },
    { name: 'Other', value: 17, color: '#06b6d4' },
  ];

  const activityData = [
    { time: '00:00', uploads: 12, downloads: 24 },
    { time: '04:00', uploads: 8, downloads: 15 },
    { time: '08:00', uploads: 35, downloads: 48 },
    { time: '12:00', uploads: 52, downloads: 65 },
    { time: '16:00', uploads: 45, downloads: 58 },
    { time: '20:00', uploads: 28, downloads: 35 },
  ];

  const recentActivity = [
    { id: 1, action: 'File uploaded', file: 'project-report.pdf', user: 'John Doe', time: '2 min ago', type: 'upload' },
    { id: 2, action: 'File shared', file: 'design-mockup.fig', user: 'Sarah Smith', time: '15 min ago', type: 'share' },
    { id: 3, action: 'File downloaded', file: 'database-backup.zip', user: 'Mike Johnson', time: '1 hour ago', type: 'download' },
    { id: 4, action: 'Folder created', file: 'Q2-Reports', user: 'Emma Wilson', time: '2 hours ago', type: 'folder' },
    { id: 5, action: 'File deleted', file: 'old-data.csv', user: 'David Brown', time: '3 hours ago', type: 'delete' },
  ];

  const stats = [
    {
      title: 'Total Storage',
      value: '85.2 GB',
      change: '+12.5%',
      icon: HardDrive,
      color: 'from-blue-500 to-cyan-400',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Total Files',
      value: '1,234',
      change: '+8.2%',
      icon: FolderOpen,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Active Users',
      value: '45',
      change: '+3.1%',
      icon: Users,
      color: 'from-green-500 to-emerald-400',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Bandwidth',
      value: '68.4 GB',
      change: '+15.3%',
      icon: TrendingUp,
      color: 'from-orange-500 to-amber-400',
      bgColor: 'bg-orange-50',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Dashboard Overview</h2>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your cloud storage.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-green-500 font-medium">{stat.change}</span>
                    <span className="text-sm text-gray-500">vs last month</span>
                  </div>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Storage & Bandwidth Trend */}
        <Card className="p-6 lg:col-span-2">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-gray-900">Storage & Bandwidth Trend</h3>
            <p className="text-sm text-gray-600">Monthly usage over the last 6 months</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={storageData}>
              <defs>
                <linearGradient id="colorStorage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorBandwidth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="storage" stroke="#3b82f6" fillOpacity={1} fill="url(#colorStorage)" name="Storage (GB)" />
              <Area type="monotone" dataKey="bandwidth" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorBandwidth)" name="Bandwidth (GB)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* File Types Distribution */}
        <Card className="p-6">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-gray-900">Storage by Type</h3>
            <p className="text-sm text-gray-600">Distribution of file types</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={fileTypeData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {fileTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {fileTypeData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-gray-700">{item.name}</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Activity Chart */}
      <Card className="p-6">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-gray-900">Upload & Download Activity</h3>
          <p className="text-sm text-gray-600">24-hour activity overview</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={activityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="time" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip />
            <Legend />
            <Bar dataKey="uploads" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Uploads" />
            <Bar dataKey="downloads" fill="#06b6d4" radius={[8, 8, 0, 0]} name="Downloads" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-gray-900">Recent Activity</h3>
          <p className="text-sm text-gray-600">Latest actions in your cloud</p>
        </div>
        <div className="space-y-4">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-center gap-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                activity.type === 'upload' ? 'bg-blue-100' :
                activity.type === 'download' ? 'bg-cyan-100' :
                activity.type === 'share' ? 'bg-purple-100' :
                activity.type === 'folder' ? 'bg-green-100' :
                'bg-red-100'
              }`}>
                {activity.type === 'upload' && <Upload className="w-5 h-5 text-blue-600" />}
                {activity.type === 'download' && <Download className="w-5 h-5 text-cyan-600" />}
                {activity.type === 'share' && <Users className="w-5 h-5 text-purple-600" />}
                {activity.type === 'folder' && <FolderOpen className="w-5 h-5 text-green-600" />}
                {activity.type === 'delete' && <File className="w-5 h-5 text-red-600" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900">{activity.action}</p>
                <p className="text-sm text-gray-600 truncate">{activity.file} • {activity.user}</p>
              </div>
              <span className="text-sm text-gray-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
