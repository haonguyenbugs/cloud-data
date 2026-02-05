import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { UserPlus, Mail, MoreVertical, Shield, Crown, User as UserIcon } from 'lucide-react';

export function Users() {
  const users = [
    { 
      id: 1, 
      name: 'John Doe', 
      email: 'john.doe@example.com', 
      role: 'Admin', 
      storage: '28.5 GB', 
      files: 1234,
      status: 'Active',
      avatar: 'JD',
      color: 'from-blue-500 to-cyan-400'
    },
    { 
      id: 2, 
      name: 'Sarah Smith', 
      email: 'sarah.smith@example.com', 
      role: 'Editor', 
      storage: '15.2 GB', 
      files: 567,
      status: 'Active',
      avatar: 'SS',
      color: 'from-purple-500 to-pink-500'
    },
    { 
      id: 3, 
      name: 'Mike Johnson', 
      email: 'mike.johnson@example.com', 
      role: 'Viewer', 
      storage: '8.7 GB', 
      files: 234,
      status: 'Active',
      avatar: 'MJ',
      color: 'from-green-500 to-emerald-400'
    },
    { 
      id: 4, 
      name: 'Emma Wilson', 
      email: 'emma.wilson@example.com', 
      role: 'Editor', 
      storage: '22.3 GB', 
      files: 891,
      status: 'Active',
      avatar: 'EW',
      color: 'from-orange-500 to-amber-400'
    },
    { 
      id: 5, 
      name: 'David Brown', 
      email: 'david.brown@example.com', 
      role: 'Viewer', 
      storage: '5.1 GB', 
      files: 145,
      status: 'Inactive',
      avatar: 'DB',
      color: 'from-red-500 to-pink-500'
    },
  ];

  const stats = [
    { label: 'Total Users', value: '45', icon: UserIcon, color: 'from-blue-500 to-cyan-400' },
    { label: 'Admins', value: '5', icon: Crown, color: 'from-purple-500 to-pink-500' },
    { label: 'Editors', value: '18', icon: Shield, color: 'from-green-500 to-emerald-400' },
    { label: 'Viewers', value: '22', icon: UserIcon, color: 'from-orange-500 to-amber-400' },
  ];

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'Admin':
        return <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">Admin</Badge>;
      case 'Editor':
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">Editor</Badge>;
      case 'Viewer':
        return <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100">Viewer</Badge>;
      default:
        return <Badge>{role}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    return status === 'Active' 
      ? <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge>
      : <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100">Inactive</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">User Management</h2>
          <p className="text-gray-600 mt-1">Manage users and their permissions</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white">
          <UserPlus className="w-4 h-4 mr-2" />
          Invite User
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Users Table */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-6">All Users</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">User</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm hidden md:table-cell">Role</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm hidden lg:table-cell">Storage</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm hidden xl:table-cell">Files</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm hidden sm:table-cell">Status</th>
                <th className="text-right py-3 px-4 font-medium text-gray-600 text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 group">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${user.color} flex items-center justify-center text-white font-bold flex-shrink-0`}>
                        {user.avatar}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-sm text-gray-500 truncate">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 hidden md:table-cell">
                    {getRoleBadge(user.role)}
                  </td>
                  <td className="py-4 px-4 text-gray-600 hidden lg:table-cell">{user.storage}</td>
                  <td className="py-4 px-4 text-gray-600 hidden xl:table-cell">{user.files}</td>
                  <td className="py-4 px-4 hidden sm:table-cell">
                    {getStatusBadge(user.status)}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="sm" className="h-8 px-3">
                        <Mail className="w-4 h-4 mr-1" />
                        <span className="hidden lg:inline">Message</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Role Permissions */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Role Permissions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border-2 border-purple-200 rounded-xl bg-purple-50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                <Crown className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Admin</h4>
                <p className="text-sm text-gray-600">Full access</p>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                Upload & download files
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                Manage all users
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                Access settings
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                View analytics
              </li>
            </ul>
          </div>

          <div className="p-6 border-2 border-blue-200 rounded-xl bg-blue-50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Editor</h4>
                <p className="text-sm text-gray-600">Edit access</p>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                Upload & download files
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                Edit files
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                Share files
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                Limited analytics
              </li>
            </ul>
          </div>

          <div className="p-6 border-2 border-gray-200 rounded-xl bg-gray-50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gray-500 rounded-lg flex items-center justify-center">
                <UserIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Viewer</h4>
                <p className="text-sm text-gray-600">View only</p>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-500" />
                View files
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-500" />
                Download files
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                No upload access
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                No management access
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
