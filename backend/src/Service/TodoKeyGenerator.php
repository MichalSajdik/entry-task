<?php

declare(strict_types=1);

namespace App\Service;

use App\Entity\User;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

/**
 * Issues Jira-like todo keys (e.g. ZEN00001): sequential per user, never reused.
 *
 * The counter lives on the user row. Callers must hold a write lock on that row
 * (see TodoService::create) so two concurrent requests cannot issue the same number.
 */
final readonly class TodoKeyGenerator
{
    public function __construct(
        #[Autowire(param: 'app.todo_key_prefix')]
        private string $prefix,
        #[Autowire(param: 'app.todo_key_digits')]
        private int $digits,
    ) {
    }

    public function next(User $user): string
    {
        return $this->format($user->issueNextTodoNumber());
    }

    public function format(int $number): string
    {
        return $this->prefix.str_pad((string) $number, $this->digits, '0', STR_PAD_LEFT);
    }
}
