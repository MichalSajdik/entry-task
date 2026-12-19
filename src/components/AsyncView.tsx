import {Alert, Center, Spinner, Stack} from '@chakra-ui/react';
import type {ReactNode} from 'react';
import {useTranslation} from 'react-i18next';
import {ApiError} from '../api/client';
import type {AsyncState} from '../hooks/useAsync';
import {Button} from './Button';

type AsyncViewProps<T> = {
  state: AsyncState<T>;
  onRetry: () => void;
  children: (data: T) => ReactNode;
};

/** Renders the loading, error and success state of a request. */
export function AsyncView<T>({state, onRetry, children}: AsyncViewProps<T>) {
  const {t} = useTranslation();

  if (state.status === 'loading') {
    return (
      <Center py="8">
        <Spinner color="fill.brand" aria-label={t('common.loading')} />
      </Center>
    );
  }

  if (state.status === 'error') {
    const retryable = !(state.error instanceof ApiError && state.error.status === 404);

    return (
      <Stack gap="4" align="flex-start">
        <Alert.Root status="error" role="alert">
          <Alert.Indicator />
          <Alert.Title>{state.error.message}</Alert.Title>
        </Alert.Root>
        {retryable && (
          <Button tone="secondary" onClick={onRetry}>
            {t('common.retry')}
          </Button>
        )}
      </Stack>
    );
  }

  return <>{children(state.data)}</>;
}
