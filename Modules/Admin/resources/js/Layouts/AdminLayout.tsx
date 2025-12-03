import React, { PropsWithChildren, useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import AdminSidebar from '@/Components/AdminSidebar';
import { Menu, X, LogOut, Settings } from 'lucide-react';
import FlashMessages from '@/Components/FlashMessages';

interface AdminLayoutProps extends PropsWithChildren {
    title?: string;
    breadcrumbs?: Array<{ title: string; href?: string }>;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children, title = 'Admin', breadcrumbs }) => {
    const { auth } = usePage().props as any;
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    
    // Helper function to render breadcrumbs (if needed, otherwise just display title)
    const renderBreadcrumbs = () => {
        if (!breadcrumbs || breadcrumbs.length === 0) return null;
        return (
            <div className="flex text-sm text-gray-500">
                {breadcrumbs.map((item, index) => (
                    <React.Fragment key={index}>
                        {index > 0 && <span className="mx-2">/</span>}
                        {item.href ? (
                            <Link href={item.href} className="hover:text-indigo-600 transition duration-150">
                                {item.title}
                            </Link>
                        ) : (
                            <span className="font-semibold text-gray-700">{item.title}</span>
                        )}
                    </React.Fragment>
                ))}
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-100 flex">
            <Head title={title} />
            
            {/* Desktop Sidebar */}
            <AdminSidebar />

            {/* Mobile Sidebar (Overlay) */}
            <div 
                className={`fixed inset-0 z-40 md:hidden transition-opacity ${isSidebarOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                onClick={() => setIsSidebarOpen(false)}
            >
                <div className="absolute inset-0 bg-gray-600 opacity-75"></div>
                <div className={`fixed inset-y-0 left-0 w-64 bg-gray-900 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition duration-300 ease-in-out`}>
                    <AdminSidebar />
                    <button 
                        onClick={() => setIsSidebarOpen(false)} 
                        className="absolute top-4 right-4 text-white hover:text-indigo-400 transition"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>
            </div>

            <div className="flex flex-col flex-1 w-full">
                {/* Header */}
                <header className="flex items-center justify-between h-16 bg-white shadow-md px-6 z-10">
                    <div className="flex items-center space-x-4">
                        <button 
                            onClick={() => setIsSidebarOpen(true)} 
                            className="text-gray-500 focus:outline-none md:hidden p-2 rounded-lg hover:bg-gray-100"
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        {renderBreadcrumbs()}
                    </div>

                    <div className="flex items-center space-x-4">
                        <span className="text-sm font-medium text-gray-600 hidden sm:block">
                            Welcome, {auth?.user?.name || 'Admin'}
                        </span>
                        
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="flex items-center space-x-1 text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition duration-150"
                        >
                            <LogOut className="w-5 h-5" />
                            <span className="hidden sm:block text-sm">Logout</span>
                        </Link>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1 p-6 overflow-y-auto">
                    {/* Flash messages container at the top of the content area */}
                    <div className="mb-6">
                        <FlashMessages />
                    </div>
                    
                    {/* Page Content */}
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;