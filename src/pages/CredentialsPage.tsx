import {Box, Center, Heading, Image, Text} from '@chakra-ui/react';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router-dom';
import {useAuth} from '../auth/AuthProvider';
import logo from '../assets/logo-full.svg';
import {Card} from '../components/Card';
import {CredentialsForm} from '../components/CredentialsForm';

/** Page chrome shared by login and register. */
function CredentialsPage({kind}: {kind: 'login' | 'register'}) {
  const {t} = useTranslation();
  const {signIn, signUp} = useAuth();
  const navigate = useNavigate();

  return (
    <Box maxWidth="440px" mx="auto" px="4" py="6">
      <Center mb="6">
        <Image src={logo} alt={t('app.title')} height="32px" />
      </Center>
      <Card>
        <Heading as="h1" fontSize="heading.3" fontWeight="heading.1">
          {t(`${kind}.title`)}
        </Heading>
        <Text fontSize="text.small" color="text.secondary" mt="2" mb="6">
          {t(`${kind}.intro`)}
        </Text>
        <CredentialsForm
          kind={kind}
          onSubmit={async (credentials) => {
            await (kind === 'login' ? signIn(credentials) : signUp(credentials));
            navigate('/');
          }}
        />
      </Card>
    </Box>
  );
}

export const LoginPage = () => <CredentialsPage kind="login" />;
export const RegisterPage = () => <CredentialsPage kind="register" />;
