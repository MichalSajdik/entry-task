<?php

declare(strict_types=1);

namespace App\Controller;

use App\Dto\CredentialsRequest;
use App\Dto\ErrorResponse;
use App\Dto\UserResponse;
use App\Entity\User;
use App\Repository\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Nelmio\ApiDocBundle\Attribute\Model;
use OpenApi\Attributes as OA;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;

#[Route('/api/auth')]
#[OA\Tag(name: 'Auth')]
final class AuthController extends AbstractController
{
    #[Route('/register', name: 'api_register', methods: ['POST'])]
    #[OA\Post(summary: 'Create an account and sign in (sets the session cookie)')]
    #[OA\RequestBody(content: new Model(type: CredentialsRequest::class))]
    #[OA\Response(response: 201, description: 'Account created', content: new Model(type: UserResponse::class))]
    #[OA\Response(response: 409, description: 'Username already taken', content: new Model(type: ErrorResponse::class))]
    #[OA\Response(response: 422, description: 'Validation failed', content: new Model(type: ErrorResponse::class))]
    public function register(
        #[MapRequestPayload] CredentialsRequest $credentials,
        UserRepository $users,
        UserPasswordHasherInterface $passwordHasher,
        EntityManagerInterface $entityManager,
        Security $security,
    ): JsonResponse {
        $username = trim($credentials->username);

        if (null !== $users->findOneBy(['username' => $username])) {
            return new JsonResponse(new ErrorResponse('This username is already taken.'), Response::HTTP_CONFLICT);
        }

        // The hasher needs a user object to pick the algorithm, so hash against a draft first.
        $draft = new User($username, '');
        $user = new User($username, $passwordHasher->hashPassword($draft, $credentials->password));
        $entityManager->persist($user);
        $entityManager->flush();

        $security->login($user, 'security.authenticator.json_login.main');

        return new JsonResponse(UserResponse::fromEntity($user), Response::HTTP_CREATED);
    }

    // POST /api/auth/login and /api/auth/logout are handled by the security firewall
    // (see config/packages/security.yaml); they are documented in config/packages/nelmio_api_doc.yaml.

    #[Route('/me', name: 'api_me', methods: ['GET'])]
    #[OA\Get(summary: 'The signed-in user')]
    #[OA\Response(response: 200, description: 'Signed-in user', content: new Model(type: UserResponse::class))]
    #[OA\Response(response: 401, description: 'Not signed in', content: new Model(type: ErrorResponse::class))]
    public function me(#[CurrentUser] User $user): JsonResponse
    {
        return $this->json(UserResponse::fromEntity($user));
    }
}
