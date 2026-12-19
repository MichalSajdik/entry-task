<?php

declare(strict_types=1);

namespace App\Tests\Controller;

final class AuthControllerTest extends ApiTestCase
{
    public function testProtectedEndpointsRequireSignIn(): void
    {
        $this->api('GET', '/api/todos');

        self::assertResponseStatusCodeSame(401);
    }

    public function testRegisterSignsTheUserIn(): void
    {
        $this->register('alice');

        self::assertSame(['username' => 'alice'], $this->api('GET', '/api/auth/me'));
    }

    public function testRegisterRejectsDuplicateUsername(): void
    {
        $this->register('alice');
        $this->logout();

        $this->api('POST', '/api/auth/register', ['username' => 'alice', 'password' => 'password1']);

        self::assertResponseStatusCodeSame(409);
    }

    public function testRegisterValidatesInput(): void
    {
        $response = $this->api('POST', '/api/auth/register', ['username' => ' ', 'password' => 'short']);

        self::assertResponseStatusCodeSame(422);
        self::assertArrayHasKey('username', $response['errors']);
        self::assertArrayHasKey('password', $response['errors']);
    }

    public function testLoginAndLogout(): void
    {
        $this->register('alice');
        $this->logout();

        $this->api('POST', '/api/auth/login', ['username' => 'alice', 'password' => 'wrong-password']);
        self::assertResponseStatusCodeSame(401);

        $this->api('POST', '/api/auth/login', ['username' => 'alice', 'password' => 'password1']);
        self::assertResponseIsSuccessful();
        $this->api('GET', '/api/auth/me');
        self::assertResponseIsSuccessful();

        $this->logout();
        $this->api('GET', '/api/auth/me');
        self::assertResponseStatusCodeSame(401);
    }
}
