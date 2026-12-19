<?php

declare(strict_types=1);

namespace App\Controller;

use App\Dto\ErrorResponse;
use App\Dto\TodoRequest;
use App\Dto\TodoResponse;
use App\Entity\Todo;
use App\Entity\User;
use App\Repository\TodoRepository;
use App\Service\TodoService;
use Doctrine\ORM\EntityManagerInterface;
use Nelmio\ApiDocBundle\Attribute\Model;
use OpenApi\Attributes as OA;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;

#[Route('/api/todos')]
#[OA\Tag(name: 'Todos')]
#[OA\Response(response: 401, description: 'Not signed in', content: new Model(type: ErrorResponse::class))]
final class TodoController extends AbstractController
{
    public function __construct(
        private readonly TodoRepository $todos,
        private readonly EntityManagerInterface $entityManager,
    ) {
    }

    #[Route('', name: 'api_todos_list', methods: ['GET'])]
    #[OA\Get(summary: 'All todos of the signed-in user, oldest first')]
    #[OA\Response(
        response: 200,
        description: 'Todos',
        content: new OA\JsonContent(type: 'array', items: new OA\Items(ref: new Model(type: TodoResponse::class))),
    )]
    public function list(#[CurrentUser] User $user): JsonResponse
    {
        return $this->json(array_map(TodoResponse::fromEntity(...), $this->todos->findByOwner($user)));
    }

    #[Route('', name: 'api_todos_create', methods: ['POST'])]
    #[OA\Post(summary: 'Create a todo; the server assigns its key')]
    #[OA\RequestBody(content: new Model(type: TodoRequest::class))]
    #[OA\Response(response: 201, description: 'Created', content: new Model(type: TodoResponse::class))]
    #[OA\Response(response: 422, description: 'Validation failed', content: new Model(type: ErrorResponse::class))]
    public function create(
        #[CurrentUser] User $user,
        #[MapRequestPayload] TodoRequest $request,
        TodoService $todoService,
    ): JsonResponse {
        $todo = $todoService->create($user, $request->normalizedTitle(), $request->normalizedDescription());

        return $this->json(TodoResponse::fromEntity($todo), Response::HTTP_CREATED);
    }

    #[Route('/{key}', name: 'api_todos_show', methods: ['GET'], requirements: ['key' => '[A-Za-z0-9]+'])]
    #[OA\Get(summary: 'One todo')]
    #[OA\Response(response: 200, description: 'Todo', content: new Model(type: TodoResponse::class))]
    #[OA\Response(response: 404, description: 'Not found (or owned by someone else)', content: new Model(type: ErrorResponse::class))]
    public function show(#[CurrentUser] User $user, string $key): JsonResponse
    {
        return $this->json(TodoResponse::fromEntity($this->findOr404($user, $key)));
    }

    #[Route('/{key}', name: 'api_todos_update', methods: ['PUT'], requirements: ['key' => '[A-Za-z0-9]+'])]
    #[OA\Put(summary: 'Replace title and description of a todo')]
    #[OA\RequestBody(content: new Model(type: TodoRequest::class))]
    #[OA\Response(response: 200, description: 'Updated', content: new Model(type: TodoResponse::class))]
    #[OA\Response(response: 404, description: 'Not found', content: new Model(type: ErrorResponse::class))]
    #[OA\Response(response: 422, description: 'Validation failed', content: new Model(type: ErrorResponse::class))]
    public function update(#[CurrentUser] User $user, string $key, #[MapRequestPayload] TodoRequest $request): JsonResponse
    {
        $todo = $this->findOr404($user, $key);
        $todo->update($request->normalizedTitle(), $request->normalizedDescription());
        $this->entityManager->flush();

        return $this->json(TodoResponse::fromEntity($todo));
    }

    #[Route('/{key}', name: 'api_todos_delete', methods: ['DELETE'], requirements: ['key' => '[A-Za-z0-9]+'])]
    #[OA\Delete(summary: 'Delete a todo (its key is never reused)')]
    #[OA\Response(response: 204, description: 'Deleted')]
    #[OA\Response(response: 404, description: 'Not found', content: new Model(type: ErrorResponse::class))]
    public function delete(#[CurrentUser] User $user, string $key): Response
    {
        $this->entityManager->remove($this->findOr404($user, $key));
        $this->entityManager->flush();

        return new Response(status: Response::HTTP_NO_CONTENT);
    }

    #[Route('/{key}/complete', name: 'api_todos_complete', methods: ['POST'], requirements: ['key' => '[A-Za-z0-9]+'])]
    #[OA\Post(summary: 'Mark a todo as completed')]
    #[OA\Response(response: 200, description: 'Updated', content: new Model(type: TodoResponse::class))]
    #[OA\Response(response: 404, description: 'Not found', content: new Model(type: ErrorResponse::class))]
    public function complete(#[CurrentUser] User $user, string $key): JsonResponse
    {
        return $this->setCompleted($user, $key, true);
    }

    #[Route('/{key}/complete', name: 'api_todos_incomplete', methods: ['DELETE'], requirements: ['key' => '[A-Za-z0-9]+'])]
    #[OA\Delete(summary: 'Mark a todo as not completed')]
    #[OA\Response(response: 200, description: 'Updated', content: new Model(type: TodoResponse::class))]
    #[OA\Response(response: 404, description: 'Not found', content: new Model(type: ErrorResponse::class))]
    public function incomplete(#[CurrentUser] User $user, string $key): JsonResponse
    {
        return $this->setCompleted($user, $key, false);
    }

    private function setCompleted(User $user, string $key, bool $completed): JsonResponse
    {
        $todo = $this->findOr404($user, $key);
        $todo->setCompleted($completed);
        $this->entityManager->flush();

        return $this->json(TodoResponse::fromEntity($todo));
    }

    private function findOr404(User $user, string $key): Todo
    {
        return $this->todos->findOneByOwnerAndKey($user, $key)
            ?? throw new NotFoundHttpException('Todo not found.');
    }
}
