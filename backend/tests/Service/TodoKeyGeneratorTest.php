<?php

declare(strict_types=1);

namespace App\Tests\Service;

use App\Entity\User;
use App\Service\TodoKeyGenerator;
use PHPUnit\Framework\TestCase;

final class TodoKeyGeneratorTest extends TestCase
{
    public function testFormatsKeyWithConfiguredPrefixAndDigits(): void
    {
        $generator = new TodoKeyGenerator('ZEN', 5);

        self::assertSame('ZEN00001', $generator->format(1));
        self::assertSame('ZEN12345', $generator->format(12345));
        self::assertSame('TASK0042', (new TodoKeyGenerator('TASK', 4))->format(42));
    }

    public function testIssuesSequentialKeysPerUser(): void
    {
        $generator = new TodoKeyGenerator('ZEN', 5);
        $alice = new User('alice', 'hash');
        $bob = new User('bob', 'hash');

        self::assertSame('ZEN00001', $generator->next($alice));
        self::assertSame('ZEN00002', $generator->next($alice));
        self::assertSame('ZEN00001', $generator->next($bob));
    }
}
