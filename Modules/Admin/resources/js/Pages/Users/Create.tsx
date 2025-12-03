import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Role } from '@/types';

// The useForm state structure must match what is submitted to the backend.
// We are submitting the role name (string), not the full Role object.

interface CreateProps {
    roles: Role[];
}

const Create: React.FC<CreateProps> = ({ roles }) => {
    // 1. FIX: Initialize data.role with a primitive string (the role name)
    const initialRoleName = roles.length > 0 ? roles[0].name : '';

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: initialRoleName, // <--- Now consistently a string
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.users.store'));
    };
    
    // We use data.role (string) for the value, and the key/value for options
    const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setData('role', e.target.value);
    };

    return (
        <AdminLayout>
            <Head title="Create User" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-xl sm:rounded-lg p-6">
                        <h1 className="text-2xl font-bold mb-6 text-gray-800">Create New User</h1>

                        <form onSubmit={submit} className="space-y-6">
                            {/* Name */}
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                                <input
                                    id="name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                    autoFocus
                                />
                                {errors.name && <div className="text-red-500 mt-1 text-sm">{errors.name}</div>}
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                />
                                {errors.email && <div className="text-red-500 mt-1 text-sm">{errors.email}</div>}
                            </div>

                            {/* Password */}
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                                <input
                                    id="password"
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                    placeholder="Enter a password"
                                />
                                {errors.password && <div className="text-red-500 mt-1 text-sm">{errors.password}</div>}
                            </div>

                            {/* Password Confirmation */}
                            <div>
                                <label htmlFor="password_confirmation" className="block text-sm font-medium text-gray-700">Confirm Password</label>
                                <input
                                    id="password_confirmation"
                                    type="password"
                                    value={data.password_confirmation}
                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                    placeholder="Confirm the password"
                                />
                                {errors.password_confirmation && <div className="text-red-500 mt-1 text-sm">{errors.password_confirmation}</div>}
                            </div>

                            {/* Role Selection */}
                            <div>
                                <label htmlFor="role" className="block text-sm font-medium text-gray-700">Role</label>
                                <select
                                    id="role"
                                    // 2. FIX: Bind value directly to data.role (string)
                                    value={data.role}
                                    onChange={handleRoleChange} // 3. FIX: Use new handler
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                >
                                    {/* 4. FIX: Correctly map over Role[] and use role.name for value and display */}
                                    {roles.map((role: Role) => (
                                        <option key={role.id} value={role.name}>
                                            {role.name.charAt(0).toUpperCase() + role.name.slice(1)}
                                        </option>
                                    ))}
                                </select>
                                {errors.role && <div className="text-red-500 mt-1 text-sm">{errors.role}</div>}
                            </div>

                            <div className="flex items-center justify-end space-x-4 pt-4">
                                <Link
                                    href={route('admin.users.index')}
                                    className="text-gray-600 hover:text-gray-900 transition duration-150"
                                >
                                    Cancel
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition duration-150 disabled:opacity-50"
                                >
                                    {processing ? 'Saving...' : 'Create User'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Create;