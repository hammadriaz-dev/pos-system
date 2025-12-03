<?php

namespace Modules\Admin\DTO;

readonly class UserDTO
{
    private function __construct(
        private string  $name,
        private string  $email,
        private ?string $password,
        private string  $role,
    ) {
    }

    public static function create(
        string  $name,
        string  $email,
        ?string $password,
        string  $role,
    ): self {
        return new self(
            name: $name,
            email: $email,
            password: $password,
            role: $role,
        );
    }

    // Getters

    public function getName(): string
    {
        return $this->name;
    }

    public function getEmail(): string
    {
        return $this->email;
    }

    public function getPassword(): ?string
    {
        return $this->password;
    }

    public function getRole(): string
    {
        return $this->role;
    }
}
