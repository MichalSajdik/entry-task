<?php

declare(strict_types=1);

namespace App\Dto;

final readonly class ErrorResponse
{
    /**
     * @param array<string, string>|null $errors field name => message, for validation failures
     */
    public function __construct(
        public string $message,
        public ?array $errors = null,
    ) {
    }
}
