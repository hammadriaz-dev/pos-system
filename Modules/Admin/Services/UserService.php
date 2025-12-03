<?php

namespace Modules\Admin\Services;

use App\Models\User;
use Modules\Admin\DTO\UserDTO;
use Modules\Admin\Contracts\Repositories\UserRepositoryInterface;
use Modules\Admin\Contracts\Services\UserServiceInterface;
use Spatie\Permission\Models\Role;
use Illuminate\Support\Facades\Hash;

class UserService implements UserServiceInterface
{
    public function __construct(
        private UserRepositoryInterface $repo
    ) {}

    /**
     * Get users with all available roles.
     */
    public function getUsersAndRoles(): array
    {
        return [
            'users' => $this->repo->all(),
            'roles' => Role::pluck('name'),
        ];
    }

    /**
     * Create a new user with hashed password and assigned role.
     */
    public function store(UserDTO $dto): User
    {
        return $this->repo->create(
            name: $dto->getName(),
            email: $dto->getEmail(),
            password: $dto->getPassword()
                ? Hash::make($dto->getPassword())
                : null,
            role: $dto->getRole()
        );
    }

    /**
     * Update an existing user, with optional password + role sync.
     */
    public function update(User $user, UserDTO $dto): User
    {
        return $this->repo->update(
            user: $user,
            name: $dto->getName(),
            email: $dto->getEmail(),
            password: $dto->getPassword()
                ? Hash::make($dto->getPassword())
                : null,
            role: $dto->getRole()
        );
    }

    /**
     * Delete a user (with optional self-delete protection).
     */
        public function destroy(User $user): bool
        {
            if ($user->id === auth()->id()) {
                throw new \Exception("You cannot delete your own account.");
            }

            return $this->repo->delete($user);
        }
}
