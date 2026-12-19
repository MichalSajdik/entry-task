<?php

declare(strict_types=1);

namespace App\Dto;

use App\Entity\Todo;

final readonly class TodoResponse
{
    public function __construct(
        public string $key,
        public string $title,
        public ?string $description,
        public bool $completed,
        public string $createdAt,
    ) {
    }

    public static function fromEntity(Todo $todo): self
    {
        return new self(
            $todo->getKey(),
            $todo->getTitle(),
            $todo->getDescription(),
            $todo->isCompleted(),
            $todo->getCreatedAt()->format(\DATE_ATOM),
        );
    }
}
