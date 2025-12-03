import { Link } from '@inertiajs/react';
import React from 'react';
import { Users, LayoutDashboard, ShoppingCart } from 'lucide-react';
import { route } from 'ziggy-js';

// Define navigation items
const navItems = [
    { name: 'Dashboard', href: route('admin.dashboard'), icon: LayoutDashboard },
    { name: 'User Management', href: route('admin.users.index'), icon: Users },
    { name: 'POS System', href: '#', icon: ShoppingCart }, // Placeholder for future POS module
];

const AdminSidebar: React.FC = () => {
    // Determine the current path for active state highlighting
    const currentPath = window.location.pathname;

    return (
        <aside className="w-64 flex-shrink-0 bg-gray-900 text-white p-4 hidden md:block border-r border-gray-800">
            <div className="py-4 mb-8 text-xl font-extrabold text-indigo-400 border-b border-gray-800">
                Admin Panel
            </div>
            
            <nav className="space-y-2">
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className={`flex items-center space-x-3 p-3 rounded-xl transition duration-150 
                            ${currentPath.startsWith(item.href) ? 
                                'bg-indigo-600 text-white shadow-lg' : 
                                'text-gray-300 hover:bg-gray-800 hover:text-indigo-400'
                            }`}
                    >
                        <item.icon className="w-5 h-5" />
                        <span className="font-medium">{item.name}</span>
                    </Link>
                ))}
            </nav>
        </aside>
    );
};

export default AdminSidebar;