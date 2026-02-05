import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { User, Mail, Bell, Shield, CreditCard, Globe, Moon, Sun } from 'lucide-react';
import { useState } from 'react';

export function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Settings</h2>
        <p className="text-gray-600 mt-1">Manage your account and preferences</p>
      </div>

      {/* Profile Settings */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Profile Settings</h3>
            <p className="text-sm text-gray-600">Update your personal information</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="firstName">First Name</Label>
            <Input id="firstName" defaultValue="John" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName">Last Name</Label>
            <Input id="lastName" defaultValue="Doe" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" defaultValue="john.doe@example.com" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="bio">Bio</Label>
            <textarea
              id="bio"
              className="w-full min-h-[100px] px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              defaultValue="Cloud storage enthusiast and tech professional."
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <Button variant="outline">Cancel</Button>
          <Button className="bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white">
            Save Changes
          </Button>
        </div>
      </Card>

      {/* Notification Settings */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <Bell className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Notifications</h3>
            <p className="text-sm text-gray-600">Manage how you receive notifications</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Email Notifications</p>
              <p className="text-sm text-gray-600">Receive email updates about your account</p>
            </div>
            <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Push Notifications</p>
              <p className="text-sm text-gray-600">Receive push notifications in your browser</p>
            </div>
            <Switch checked={pushNotifications} onCheckedChange={setPushNotifications} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Activity Alerts</p>
              <p className="text-sm text-gray-600">Get notified about file activities</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Weekly Summary</p>
              <p className="text-sm text-gray-600">Receive weekly usage summaries</p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </Card>

      {/* Security Settings */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-400 rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Security</h3>
            <p className="text-sm text-gray-600">Manage your security preferences</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Two-Factor Authentication</p>
              <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
            </div>
            <Switch checked={twoFactor} onCheckedChange={setTwoFactor} />
          </div>
          
          <div className="pt-4 border-t border-gray-200">
            <Label htmlFor="currentPassword" className="mb-2 block">Current Password</Label>
            <Input id="currentPassword" type="password" placeholder="Enter current password" className="mb-4" />
            
            <Label htmlFor="newPassword" className="mb-2 block">New Password</Label>
            <Input id="newPassword" type="password" placeholder="Enter new password" className="mb-4" />
            
            <Label htmlFor="confirmPassword" className="mb-2 block">Confirm New Password</Label>
            <Input id="confirmPassword" type="password" placeholder="Confirm new password" />
            
            <Button className="mt-4" variant="outline">Update Password</Button>
          </div>
        </div>
      </Card>

      {/* Appearance Settings */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-400 rounded-lg flex items-center justify-center">
            {darkMode ? <Moon className="w-5 h-5 text-white" /> : <Sun className="w-5 h-5 text-white" />}
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Appearance</h3>
            <p className="text-sm text-gray-600">Customize how Clouder looks</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Dark Mode</p>
              <p className="text-sm text-gray-600">Switch to dark theme</p>
            </div>
            <Switch checked={darkMode} onCheckedChange={setDarkMode} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Compact View</p>
              <p className="text-sm text-gray-600">Show more content on screen</p>
            </div>
            <Switch />
          </div>
        </div>
      </Card>

      {/* Storage Plan */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <CreditCard className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Storage Plan</h3>
            <p className="text-sm text-gray-600">Manage your subscription</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 transition-colors cursor-pointer">
            <h4 className="font-bold text-gray-900 mb-2">Basic</h4>
            <p className="text-3xl font-bold text-gray-900 mb-1">$4.99</p>
            <p className="text-sm text-gray-600 mb-4">per month</p>
            <ul className="space-y-2 text-sm text-gray-700 mb-4">
              <li>• 100 GB Storage</li>
              <li>• 5 Users</li>
              <li>• Basic Support</li>
            </ul>
            <Button variant="outline" className="w-full">Current Plan</Button>
          </div>

          <div className="p-6 border-2 border-blue-500 rounded-xl bg-blue-50 relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">Popular</span>
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Pro</h4>
            <p className="text-3xl font-bold text-blue-600 mb-1">$9.99</p>
            <p className="text-sm text-gray-600 mb-4">per month</p>
            <ul className="space-y-2 text-sm text-gray-700 mb-4">
              <li>• 500 GB Storage</li>
              <li>• 20 Users</li>
              <li>• Priority Support</li>
            </ul>
            <Button className="w-full bg-blue-500 hover:bg-blue-600">Upgrade</Button>
          </div>

          <div className="p-6 border-2 border-gray-200 rounded-xl hover:border-purple-500 transition-colors cursor-pointer">
            <h4 className="font-bold text-gray-900 mb-2">Enterprise</h4>
            <p className="text-3xl font-bold text-gray-900 mb-1">$29.99</p>
            <p className="text-sm text-gray-600 mb-4">per month</p>
            <ul className="space-y-2 text-sm text-gray-700 mb-4">
              <li>• 2 TB Storage</li>
              <li>• Unlimited Users</li>
              <li>• 24/7 Support</li>
            </ul>
            <Button variant="outline" className="w-full">Upgrade</Button>
          </div>
        </div>
      </Card>

      {/* Language & Region */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-400 rounded-lg flex items-center justify-center">
            <Globe className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Language & Region</h3>
            <p className="text-sm text-gray-600">Set your language and timezone</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="language">Language</Label>
            <select id="language" className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>English (US)</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="timezone">Timezone</Label>
            <select id="timezone" className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>UTC-08:00 (Pacific Time)</option>
              <option>UTC-05:00 (Eastern Time)</option>
              <option>UTC+00:00 (GMT)</option>
              <option>UTC+01:00 (CET)</option>
            </select>
          </div>
        </div>
      </Card>
    </div>
  );
}
