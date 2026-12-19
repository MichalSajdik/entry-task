<?php

declare(strict_types=1);

namespace App\EventListener;

use App\Dto\ErrorResponse;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Event\ExceptionEvent;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Symfony\Component\Validator\Exception\ValidationFailedException;

/** Renders HTTP errors of the API as `{message, errors?}` JSON. */
final class ApiExceptionListener
{
    #[AsEventListener]
    public function onException(ExceptionEvent $event): void
    {
        $exception = $event->getThrowable();

        if (!str_starts_with($event->getRequest()->getPathInfo(), '/api') || !$exception instanceof HttpExceptionInterface) {
            return;
        }

        $validation = $exception->getPrevious();
        $body = $validation instanceof ValidationFailedException
            ? new ErrorResponse('Validation failed.', $this->violationsToMap($validation))
            : new ErrorResponse($exception->getMessage());

        $event->setResponse(new JsonResponse($body, $exception->getStatusCode(), $exception->getHeaders()));
    }

    /** @return array<string, string> */
    private function violationsToMap(ValidationFailedException $exception): array
    {
        $errors = [];
        foreach ($exception->getViolations() as $violation) {
            $errors[$violation->getPropertyPath()] ??= (string) $violation->getMessage();
        }

        return $errors;
    }
}
