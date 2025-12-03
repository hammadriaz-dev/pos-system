<?php

namespace Modules\Admin\Contracts\Repositories;

use Illuminate\Support\Collection;
use App\Models\User;

interface UserRepositoryInterface
{
    /**
     * Get all users.
     *
     * @return Collection|User[]
     */
    public function all(): Collection;

    /**
     * Find a user by ID.
     *
     * @param int $id
     * @return User|null
     */
    public function find(int $id): ?User;

    /**
     * Create a new user.
     *
     * @param string $name
     * @param string $email
     * @param string|null $password
     * @param string $role
     * @return User
     */
    public function create(
        string $name,
        string $email,
        ?string $password,
        string $role
    ): User;

    /**
     * Update an existing user.
     *
     * @param User $user
     * @param string|null $name
     * @param string|null $email
     * @param string|null $password
     * @param string|null $role
     * @return User
     */
    public function update(
        User $user,
        ?string $name,
        ?string $email,
        ?string $password,
        ?string $role
    ): User;

    /**
     * Delete a user.
     *
     * @param User $user
     * @return bool|null
     */
    public function delete(User $user): ?bool;

    /**
     * Get all users having a specific role.
     *
     * @param string $role
     * @return Collection|User[]
     */
    public function allByRole(string $role): Collection;
}
