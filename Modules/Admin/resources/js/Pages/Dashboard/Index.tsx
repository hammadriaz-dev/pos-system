import React from 'react';
import {Link, Head } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

// Placeholder utility function for generic dashboard cards
const PlaceholderCard: React.FC<{ title: string; value: string; color: string }> = ({ title, value, color }) => (
    <div className={`relative p-6 rounded-xl shadow-lg border border-gray-200 ${color} text-white transition duration-300 hover:shadow-xl`}>
        <h3 className="text-sm font-semibold uppercase opacity-80">{title}</h3>
        <p className="mt-1 text-3xl font-extrabold">{value}</p>
        <div className="absolute top-0 right-0 w-16 h-16 rounded-bl-3xl bg-white/10"></div>
    </div>
);

const breadcrumbs = [
    {
        title: 'Dashboard',
    },
];

const AdminDashboard: React.FC = () => {
    return (
        <AdminLayout title="Admin Dashboard" breadcrumbs={breadcrumbs}>
            <Head title="Admin Dashboard" />
            
            <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Admin Overview</h1>

            {/* Top Stat Cards */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                <PlaceholderCard title="Total Users" value="2,450" color="bg-indigo-500" />
                <PlaceholderCard title="Pending Orders" value="12" color="bg-yellow-500" />
                <PlaceholderCard title="Revenue (MTD)" value="$45,320" color="bg-green-500" />
                <PlaceholderCard title="System Load" value="78%" color="bg-red-500" />
            </div>

            {/* Main Content Sections (Similar to your sample) */}
            <div className="grid auto-rows-min gap-6 lg:grid-cols-3">
                
                {/* User Activity Chart Placeholder (Larger Section) */}
                <div className="relative h-96 lg:col-span-2 overflow-hidden rounded-xl bg-white shadow-lg p-6 border border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">User Activity (Placeholder)</h2>
                    <div className="h-full w-full flex items-center justify-center text-gray-400 text-lg">
                        [Placeholder for a Chart/Graph]
                    </div>
                </div>

                {/* Quick Access/Recent Users */}
                <div className="relative h-96 overflow-hidden rounded-xl bg-white shadow-lg p-6 border border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Logins</h2>
                    <ul className="space-y-3">
                        {['Jane Doe', 'John Smith', 'Alice Johnson'].map((name, index) => (
                            <li key={index} className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                                <span>{name}</span>
                                <span className="text-xs text-gray-500">5 min ago</span>
                            </li>
                        ))}
                        <li className="text-center pt-2">
                            <Link href={route('admin.users.index')} className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
                                View All Users
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminDashboard;