<?php

declare(strict_types=1);

namespace App\Dto;

use App\Entity\User;

final readonly class UserResponse
{
    public function __construct(
        public string $username,
    ) {
    }

    public static function fromEntity(User $user): self
    {
        return new self($user->getUsername());
    }
}
