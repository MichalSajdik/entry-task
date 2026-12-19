import {Alert, Box, Flex, Text, chakra} from '@chakra-ui/react';
import {useState, type FormEvent} from 'react';
import {useTranslation} from 'react-i18next';
import {Link} from 'react-router-dom';
import type {Credentials} from '../api/types';
import iconForward from '../assets/icons/icon-forward.svg';
import iconHide from '../assets/icons/icon-hide.svg';
import iconShow from '../assets/icons/icon-show.svg';
import {Button} from './Button';
import {Icon} from './Icon';
import {FormField, TextInput} from './TextField';

type CredentialsFormProps = {
  /** Picks the texts (`login.*` or `register.*`) and the autofill hint of the password. */
  kind: 'login' | 'register';
  onSubmit: (credentials: Credentials) => Promise<void>;
};

/** Username and password form shared by the login and register pages. */
export function CredentialsForm({kind, onSubmit}: CredentialsFormProps) {
  const {t} = useTranslation();
  const [credentials, setCredentials] = useState<Credentials>({username: '', password: ''});
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const usernameMissing = submitted && credentials.username.trim() === '';
  const passwordMissing = submitted && credentials.password === '';

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (credentials.username.trim() === '' || credentials.password === '') return;

    setServerError(null);
    setSubmitting(true);
    try {
      await onSubmit({...credentials, username: credentials.username.trim()});
    } catch (error) {
      setServerError(error instanceof Error ? error.message : t('error.generic'));
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate>
      {serverError && (
        <Alert.Root status="error" role="alert" mb="4">
          <Alert.Indicator />
          <Alert.Title>{serverError}</Alert.Title>
        </Alert.Root>
      )}
      <FormField
        label={t('auth.username')}
        required
        error={usernameMissing ? t('auth.mandatory') : undefined}
      >
        <TextInput
          autoComplete="username"
          value={credentials.username}
          onChange={(event) => setCredentials({...credentials, username: event.target.value})}
        />
      </FormField>
      <FormField
        label={t('auth.password')}
        required
        error={passwordMissing ? t('auth.mandatory') : undefined}
      >
        <Box position="relative" width="100%">
          <TextInput
            type={showPassword ? 'text' : 'password'}
            autoComplete={kind === 'login' ? 'current-password' : 'new-password'}
            pe="10"
            value={credentials.password}
            onChange={(event) => setCredentials({...credentials, password: event.target.value})}
          />
          <chakra.button
            type="button"
            aria-label={showPassword ? t('auth.hidePassword') : t('auth.showPassword')}
            aria-pressed={showPassword}
            onClick={() => setShowPassword(!showPassword)}
            position="absolute"
            insetY="0"
            insetEnd="0"
            px="3"
            display="grid"
            placeItems="center"
            cursor="pointer"
          >
            <Icon src={showPassword ? iconHide : iconShow} />
          </chakra.button>
        </Box>
      </FormField>
      <Button type="submit" width="100%" loading={submitting}>
        {t(`${kind}.submit`)}
        <Icon src={iconForward} />
      </Button>
      <Flex justify="center" gap="1" mt="4" fontSize="text.small" color="text.secondary">
        <Text>{t(`${kind}.switchPrompt`)}</Text>
        <Link to={kind === 'login' ? '/register' : '/login'}>
          <Text
            as="span"
            color="fill.brand"
            fontWeight="text.alternative"
            _hover={{textDecoration: 'underline'}}
          >
            {t(`${kind}.switchLink`)}
          </Text>
        </Link>
      </Flex>
    </form>
  );
}
