<?php

namespace Modules\Core\Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class PermissionTableSeeder extends Seeder
{
    public function run(): void
    {
        $permissions = [
            // Admin Panel Permissions
            'view user management',
            'create user',
            'edit user',
            'delete user',
            'assign role',

            // Inventory Permissions (for Manager/Admin)
            'view inventory',
            'create product',
            // ... add other necessary permissions (sales, reports, etc.)
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission]);
        }

        // --- Assign Permissions to the 'admin' Role ---
        $adminRole = Role::where('name', 'admin')->first();
        if ($adminRole) {
            $adminRole->givePermissionTo(Permission::all()); // Admin gets everything
        }
    }
}