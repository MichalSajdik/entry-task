import i18n from 'i18next';

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

type ErrorBody = {message?: string; errors?: Record<string, string> | null};

async function toApiError(response: Response): Promise<ApiError> {
  const body: ErrorBody | null = await response.json().catch(() => null);
  const fieldMessages = body?.errors ? Object.values(body.errors).join(' ') : '';

  return new ApiError(fieldMessages || body?.message || i18n.t('error.generic'), response.status);
}

/** Calls the JSON API; resolves with the parsed body (undefined for 204) or throws an ApiError. */
export async function request<T = void>(method: string, path: string, body?: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`/api${path}`, {
      method,
      credentials: 'include',
      headers: body === undefined ? undefined : {'Content-Type': 'application/json'},
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(i18n.t('error.network'), 0);
  }

  if (!response.ok) {
    throw await toApiError(response);
  }

  return (response.status === 204 ? undefined : await response.json()) as T;
}
