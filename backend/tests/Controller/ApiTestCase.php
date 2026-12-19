<?php

declare(strict_types=1);

namespace App\Tests\Controller;

use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

abstract class ApiTestCase extends WebTestCase
{
    protected KernelBrowser $client;

    protected function setUp(): void
    {
        $this->client = static::createClient();

        $connection = static::getContainer()->get(EntityManagerInterface::class)->getConnection();
        $connection->executeStatement('TRUNCATE TABLE todos, users RESTART IDENTITY CASCADE');
    }

    /**
     * @param array<string, mixed>|null $body
     *
     * @return array<string, mixed>|list<array<string, mixed>>|null
     */
    protected function api(string $method, string $uri, ?array $body = null): array|null
    {
        $this->client->jsonRequest($method, $uri, $body ?? []);
        $content = $this->client->getResponse()->getContent();

        return '' === $content ? null : json_decode($content, true, flags: \JSON_THROW_ON_ERROR);
    }

    protected function register(string $username): void
    {
        $this->api('POST', '/api/auth/register', ['username' => $username, 'password' => 'password1']);
        self::assertResponseStatusCodeSame(201);
    }

    protected function logout(): void
    {
        $this->api('POST', '/api/auth/logout');
        self::assertResponseStatusCodeSame(204);
    }
}
