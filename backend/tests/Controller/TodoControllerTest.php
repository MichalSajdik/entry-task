<?php

declare(strict_types=1);

namespace App\Tests\Controller;

final class TodoControllerTest extends ApiTestCase
{
    public function testCreatesTodosWithSequentialKeys(): void
    {
        $this->register('alice');

        $first = $this->api('POST', '/api/todos', ['title' => ' First ', 'description' => '  ']);
        $second = $this->api('POST', '/api/todos', ['title' => 'Second', 'description' => 'More']);

        self::assertSame('ZEN00001', $first['key']);
        self::assertSame('First', $first['title']);
        self::assertNull($first['description']);
        self::assertFalse($first['completed']);
        self::assertSame('ZEN00002', $second['key']);
    }

    public function testKeysAreNeverReusedAfterDelete(): void
    {
        $this->register('alice');
        $this->api('POST', '/api/todos', ['title' => 'One']);
        $this->api('POST', '/api/todos', ['title' => 'Two']);

        $this->api('DELETE', '/api/todos/ZEN00002');
        self::assertResponseStatusCodeSame(204);

        $third = $this->api('POST', '/api/todos', ['title' => 'Three']);
        self::assertSame('ZEN00003', $third['key']);
    }

    public function testKeysAreCountedPerUser(): void
    {
        $this->register('alice');
        $this->api('POST', '/api/todos', ['title' => 'Alice']);
        $this->logout();

        $this->register('bob');
        $todo = $this->api('POST', '/api/todos', ['title' => 'Bob']);

        self::assertSame('ZEN00001', $todo['key']);
    }

    public function testRejectsBlankTitle(): void
    {
        $this->register('alice');

        $response = $this->api('POST', '/api/todos', ['title' => '   ']);

        self::assertResponseStatusCodeSame(422);
        self::assertArrayHasKey('title', $response['errors']);
    }

    public function testUpdatesAndCompletesTodo(): void
    {
        $this->register('alice');
        $this->api('POST', '/api/todos', ['title' => 'One']);

        $updated = $this->api('PUT', '/api/todos/ZEN00001', ['title' => 'Uno', 'description' => 'Details']);
        self::assertSame('Uno', $updated['title']);
        self::assertSame('Details', $updated['description']);

        self::assertTrue($this->api('POST', '/api/todos/ZEN00001/complete')['completed']);
        self::assertFalse($this->api('DELETE', '/api/todos/ZEN00001/complete')['completed']);
    }

    public function testUserCannotSeeOrTouchOtherUsersTodos(): void
    {
        $this->register('alice');
        $this->api('POST', '/api/todos', ['title' => 'Private']);
        $this->logout();

        $this->register('bob');

        self::assertSame([], $this->api('GET', '/api/todos'));

        $this->api('GET', '/api/todos/ZEN00001');
        self::assertResponseStatusCodeSame(404);
        $this->api('PUT', '/api/todos/ZEN00001', ['title' => 'Hacked']);
        self::assertResponseStatusCodeSame(404);
        $this->api('POST', '/api/todos/ZEN00001/complete');
        self::assertResponseStatusCodeSame(404);
        $this->api('DELETE', '/api/todos/ZEN00001');
        self::assertResponseStatusCodeSame(404);
    }
}
