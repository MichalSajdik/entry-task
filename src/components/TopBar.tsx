import {Flex, Image, chakra} from '@chakra-ui/react';
import {useTranslation} from 'react-i18next';
import {Link} from 'react-router-dom';
import {useAuth, useUser} from '../auth/AuthProvider';
import logo from '../assets/logo-full.svg';
import {Avatar} from './Avatar';
import {showError} from './Toaster';

export function TopBar() {
  const {t} = useTranslation();
  const {signOut} = useAuth();
  const user = useUser();

  return (
    <Flex as="header" align="center" justify="space-between" py="6">
      <Link to="/" aria-label={t('app.title')}>
        <Image src={logo} alt="" height="28px" />
      </Link>
      <Flex align="center" gap="3" fontSize="text.small" fontWeight="text.alternative">
        <Flex align="center" gap="2">
          <Avatar name={user.username} />
          {user.username}
        </Flex>
        <chakra.button
          type="button"
          color="text.secondary"
          cursor="pointer"
          _hover={{color: 'text.primary'}}
          onClick={() => signOut().catch(showError)}
        >
          {t('auth.logout')}
        </chakra.button>
      </Flex>
    </Flex>
  );
}
