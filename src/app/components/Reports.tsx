import { Card } from './ui/card';
import { Button } from './ui/button';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { FileText, Download, Calendar, TrendingUp } from 'lucide-react';

export function Reports() {
  const monthlyData = [
    { month: 'Jan', uploads: 145, downloads: 234, storage: 45.2 },
    { month: 'Feb', uploads: 178, downloads: 289, storage: 52.8 },
    { month: 'Mar', uploads: 203, downloads: 321, storage: 61.5 },
    { month: 'Apr', uploads: 189, downloads: 298, storage: 68.3 },
    { month: 'May', uploads: 234, downloads: 356, storage: 75.1 },
    { month: 'Jun', uploads: 267, downloads: 398, storage: 85.2 },
  ];

  const userActivityData = [
    { name: 'John Doe', uploads: 89, downloads: 156, shares: 45 },
    { name: 'Sarah Smith', uploads: 67, downloads: 124, shares: 38 },
    { name: 'Mike Johnson', uploads: 54, downloads: 98, shares: 29 },
    { name: 'Emma Wilson', uploads: 78, downloads: 142, shares: 51 },
    { name: 'David Brown', uploads: 34, downloads: 67, shares: 18 },
  ];

  const fileTypeGrowth = [
    { type: 'Documents', value: 35, color: '#3b82f6' },
    { type: 'Images', value: 28, color: '#8b5cf6' },
    { type: 'Videos', value: 20, color: '#ec4899' },
    { type: 'Archives', value: 11, color: '#06b6d4' },
    { type: 'Others', value: 6, color: '#64748b' },
  ];

  const reportTypes = [
    {
      title: 'Monthly Summary',
      description: 'Complete overview of monthly activities',
      icon: Calendar,
      color: 'from-blue-500 to-cyan-400',
    },
    {
      title: 'Storage Analysis',
      description: 'Detailed storage usage breakdown',
      icon: TrendingUp,
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'User Activity',
      description: 'Individual user statistics and trends',
      icon: FileText,
      color: 'from-green-500 to-emerald-400',
    },
    {
      title: 'Custom Report',
      description: 'Generate custom reports with filters',
      icon: FileText,
      color: 'from-orange-500 to-amber-400',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Reports & Analytics</h2>
        <p className="text-gray-600 mt-1">Generate and download detailed reports</p>
      </div>

      {/* Quick Report Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {reportTypes.map((report, index) => {
          const Icon = report.icon;
          return (
            <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${report.color} flex items-center justify-center shadow-lg mb-4`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{report.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{report.description}</p>
              <Button size="sm" variant="outline" className="w-full group-hover:bg-gray-900 group-hover:text-white">
                <Download className="w-4 h-4 mr-2" />
                Generate
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Monthly Trends */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Monthly Trends</h3>
            <p className="text-sm text-gray-600">Uploads and downloads over time</p>
          </div>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="uploads" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 5 }} name="Uploads" />
            <Line type="monotone" dataKey="downloads" stroke="#8b5cf6" strokeWidth={3} dot={{ fill: '#8b5cf6', r: 5 }} name="Downloads" />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Activity Comparison */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Top Users Activity</h3>
              <p className="text-sm text-gray-600">Most active users this month</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={userActivityData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis type="category" dataKey="name" stroke="#6b7280" width={100} />
              <Tooltip />
              <Legend />
              <Bar dataKey="uploads" fill="#3b82f6" radius={[0, 4, 4, 0]} name="Uploads" />
              <Bar dataKey="downloads" fill="#06b6d4" radius={[0, 4, 4, 0]} name="Downloads" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* File Type Distribution */}
        <Card className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">Storage Distribution</h3>
            <p className="text-sm text-gray-600">By file type</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={fileTypeGrowth}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {fileTypeGrowth.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Storage Growth Timeline */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Storage Growth Timeline</h3>
            <p className="text-sm text-gray-600">Total storage usage over time</p>
          </div>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </Button>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip />
            <Legend />
            <Bar dataKey="storage" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Storage (GB)" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Report Summary */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Recent Reports</h3>
        <div className="space-y-3">
          {[
            { name: 'Q2_2024_Storage_Report.pdf', date: '2024-02-01', size: '2.4 MB' },
            { name: 'January_Activity_Summary.xlsx', date: '2024-01-31', size: '1.2 MB' },
            { name: 'User_Analytics_Report.pdf', date: '2024-01-28', size: '3.8 MB' },
            { name: 'Monthly_Bandwidth_Report.pdf', date: '2024-01-25', size: '1.5 MB' },
          ].map((report, index) => (
            <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{report.name}</p>
                  <p className="text-sm text-gray-600">{report.date} • {report.size}</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Download className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
