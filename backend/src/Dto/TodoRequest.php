<?php

declare(strict_types=1);

namespace App\Dto;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class TodoRequest
{
    public function __construct(
        #[Assert\NotBlank(normalizer: 'trim')]
        #[Assert\Length(max: 255)]
        public string $title = '',

        #[Assert\Length(max: 5000)]
        public ?string $description = null,
    ) {
    }

    public function normalizedTitle(): string
    {
        return trim($this->title);
    }

    public function normalizedDescription(): ?string
    {
        $description = trim($this->description ?? '');

        return '' === $description ? null : $description;
    }
}
