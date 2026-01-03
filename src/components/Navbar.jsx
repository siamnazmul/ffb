import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, User, Bell, LogOut, Search } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { FAKE_NOTIFICATIONS } from '../mock';

const Navbar = ({ onLogout }) => {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const userData = localStorage.getItem('fakebook_user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    setUnreadCount(FAKE_NOTIFICATIONS.filter(n => !n.read).length);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 border-b shadow-sm" style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Left - Logo and Search */}
          <div className="flex items-center gap-4 flex-1">
            <Link to="/" className="text-3xl font-bold" style={{ color: '#1877f2' }}>
              fakebook
            </Link>
            <div className="hidden md:block relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Search Fakebook (won't find anything real)"
                className="pl-10 h-10 bg-gray-100 border-0 rounded-full"
              />
            </div>
          </div>

          {/* Center - Navigation */}
          <div className="flex items-center gap-2">
            <Link to="/">
              <Button
                variant="ghost"
                className={`h-12 px-8 rounded-lg ${isActive('/') ? 'border-b-4' : ''}`}
                style={isActive('/') ? { borderBottomColor: '#1877f2', color: '#1877f2' } : {}}
              >
                <Home size={24} />
              </Button>
            </Link>
            <Link to="/marketplace">
              <Button
                variant="ghost"
                className={`h-12 px-8 rounded-lg ${isActive('/marketplace') ? 'border-b-4' : ''}`}
                style={isActive('/marketplace') ? { borderBottomColor: '#1877f2', color: '#1877f2' } : {}}
              >
                <ShoppingBag size={24} />
              </Button>
            </Link>
          </div>

          {/* Right - User menu */}
          <div className="flex items-center gap-2 flex-1 justify-end">
            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-gray-100 relative">
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <Badge
                      className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                      style={{ backgroundColor: '#f02849', color: 'white' }}
                    >
                      {unreadCount}
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <div className="p-4 font-bold text-lg border-b">Notifications</div>
                {FAKE_NOTIFICATIONS.map((notif) => (
                  <DropdownMenuItem key={notif.id} className="p-4 cursor-pointer">
                    <div className="space-y-1">
                      <p className={`text-sm ${!notif.read ? 'font-semibold' : ''}`}>{notif.message}</p>
                      <p className="text-xs text-blue-600">{notif.time}</p>
                    </div>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-10 rounded-full flex items-center gap-2 px-2">
                  {user && (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-8 h-8 rounded-full"
                    />
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <Link to="/profile">
                  <DropdownMenuItem className="cursor-pointer">
                    <User className="mr-2" size={16} />
                    Profile
                  </DropdownMenuItem>
                </Link>
                <DropdownMenuItem onClick={onLogout} className="cursor-pointer text-red-600">
                  <LogOut className="mr-2" size={16} />
                  Log Out (Back to Reality)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;