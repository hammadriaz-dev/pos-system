<?php

namespace Modules\Admin\Repositories;

use App\Models\User;
use Illuminate\Support\Collection;
use Modules\Admin\Contracts\Repositories\UserRepositoryInterface;
use Illuminate\Support\Facades\Hash;

class UserRepository implements UserRepositoryInterface
{
    /**
     * Get all users.
     *
     * @return Collection|User[]
     */
    public function all(): Collection
    {
        return User::with('roles:name')->get();
    }

    /**
     * Find a user by ID.
     *
     */
    public function find(int $id): ?User
    {
        return User::with('roles:name')->find($id);
    }

    /**
     * Create a new user.
     */
    public function create(
        string $name,
        string $email,
        ?string $password,
        string $role
    ): User {
        $user = User::create([
            'name'     => $name,
            'email'    => $email,
            'password' => $password ? Hash::make($password) : null,
        ]);

        // Assign role
        $user->assignRole($role);

        return $user;
    }

    /**
     * Update an existing user.
     */
    public function update(
        User $user,
        ?string $name,
        ?string $email,
        ?string $password,
        ?string $role
    ): User {
        // Only update provided fields
        $data = array_filter([
            'name'     => $name,
            'email'    => $email,
            'password' => $password ? Hash::make($password) : null,
        ], fn ($value) => !is_null($value));

        if (!empty($data)) {
            $user->update($data);
        }

        // Update role only if provided
        if (!is_null($role)) {
            $user->syncRoles([$role]);
        }

        return $user;
    }

    /**
     * Delete a user.
     */
    public function delete(User $user): ?bool
    {
        return $user->delete();
    }

    /**
     * Get all users having a specific role.
     */
    public function allByRole(string $role): Collection
    {
        return User::role($role)->get();
    }
}
