<?php

namespace Modules\Admin\Contracts\Services;

use App\Models\User;
use Illuminate\Pagination\LengthAwarePaginator;
use Modules\Admin\DTO\UserDTO;

interface UserServiceInterface
{
    /**
     * Get users and roles for display.
     */
    public function getUsersAndRoles(): array;

    /**
     * Handle the creation of a new user, including password hashing and role assignment.
     */
    public function store(UserDTO $dto): User;

    /**
     * Handle the update of an existing user, including optional password change and role update.
     */
    public function update(User $user, UserDTO $dto): User;

    /**
     * Handle the deletion of a user.
     */
    public function destroy(User $user): bool;
}