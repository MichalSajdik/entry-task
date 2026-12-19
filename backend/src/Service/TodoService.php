<?php

declare(strict_types=1);

namespace App\Service;

use App\Entity\Todo;
use App\Entity\User;
use Doctrine\DBAL\LockMode;
use Doctrine\ORM\EntityManagerInterface;

final readonly class TodoService
{
    public function __construct(
        private EntityManagerInterface $entityManager,
        private TodoKeyGenerator $keyGenerator,
    ) {
    }

    public function create(User $owner, string $title, ?string $description): Todo
    {
        return $this->entityManager->wrapInTransaction(function () use ($owner, $title, $description): Todo {
            // Serialise key generation per user: concurrent creates wait here for the counter.
            $this->entityManager->refresh($owner, LockMode::PESSIMISTIC_WRITE);

            $todo = new Todo($owner, $this->keyGenerator->next($owner), $title, $description);
            $this->entityManager->persist($todo);

            return $todo;
        });
    }
}
