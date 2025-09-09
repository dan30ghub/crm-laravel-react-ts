<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use App\Models\User;

class RolePermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $permissions = [
            'store product',
            'update product',
            'delete product',
            'view products',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(
                ['name' => $permission]
            );
        }

        $staffRole = Role::firstOrCreate([
            'name' => 'staff'
        ]);

        $staffPermissions = [
            'view products',
        ];

        $staffRole->syncPermissions($staffPermissions);

        $userStaff = User::firstOrCreate([
            'name' => 'Staff',
            'email' => 'staff@example.com',
            'password' => bcrypt('password')
        ]);

        $userStaff->assignRole($staffRole);

        $managerRole = Role::firstOrCreate([
            'name' => 'manager'
        ]);

        $managerPermissions = [
            'store product',
            'update product',
            'view products',
        ];

        $managerRole->syncPermissions($managerPermissions);

        $userManager = User::firstOrCreate([
            'name' => 'Manager',
            'email' => 'manager@example.com',
            'password' => bcrypt('password')
        ]);

        $userManager->assignRole($managerRole);

        $superAdminRole = Role::firstOrCreate([
            'name' => 'super_admin'
        ]);

        $userAdmin = User::firstOrCreate([
            'name' => 'Super Admin',
            'email' => 'superadmin@example.com',
            'password' => bcrypt('password')
        ]);

        $userAdmin->assignRole($superAdminRole);
    }
}