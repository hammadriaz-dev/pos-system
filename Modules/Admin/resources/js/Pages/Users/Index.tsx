import React from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import FlashMessages from '@/Components/FlashMessages'; 
interface IndexProps {
    users: Array<any & { current_role: string }>;
    roles: string[]; // Role names are passed as strings
}

const breadcrumbs = [
    { title: 'Dashboard', href: route('admin.dashboard') },
    { title: 'User Management' },
];

const Index: React.FC<IndexProps> = ({ users }) => {
    // Get the authenticated user (for self-delete protection logic in frontend)
    const { auth } = usePage().props as any; 
    const userId = auth?.user?.id; // Adjust based on your Auth structure

    const handleDelete = (user: any) => {
        if (confirm(`Are you sure you want to delete the user: ${user.name}?`)) {
            // Client-side precaution
            if (user.id === userId) {
                // Using a custom alert since window.alert() is forbidden in the response
                const customAlert = document.createElement('div');
                customAlert.innerText = "You cannot delete your own account.";
                customAlert.className = "fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-600 text-white p-4 rounded-xl shadow-2xl z-50 transition duration-300";
                document.body.appendChild(customAlert);
                setTimeout(() => document.body.removeChild(customAlert), 3000);

                return;
            }
            router.delete(route('admin.users.destroy', user.id));
        }
    };

    return (
        <AdminLayout title="User Management" breadcrumbs={breadcrumbs}> {/* <-- USING NEW LAYOUT */}
            <Head title="User Management" />

            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">
                        User Management
                    </h1>
                    <Link
                        href={route('admin.users.create')}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-xl transition duration-150 shadow-md hover:shadow-lg"
                    >
                        + Add New User
                    </Link>
                </div>

                <div className="bg-white overflow-hidden shadow-xl rounded-xl">
                    <div className="p-6">
                        {users.length === 0 ? (
                            <p className="text-gray-500 p-4 text-center">No users found.</p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tl-xl">Name</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tr-xl">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {users.map((user) => (
                                            <tr key={user.id} className={user.id === userId ? 'bg-indigo-50/50 hover:bg-indigo-100' : 'hover:bg-gray-50'}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                    <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                                        {user.current_role}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                    <Link
                                                        href={route('admin.users.edit', user.id)}
                                                        className="text-indigo-600 hover:text-indigo-800 mr-4 transition duration-150"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(user)}
                                                        disabled={user.id === userId}
                                                        className={`text-red-600 hover:text-red-800 transition duration-150 ${user.id === userId ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Index;