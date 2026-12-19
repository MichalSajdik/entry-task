import {Box, Heading, Text} from '@chakra-ui/react';
import {useTranslation} from 'react-i18next';
import {Link} from 'react-router-dom';
import {Card} from '../components/Card';

export function NotFoundPage() {
  const {t} = useTranslation();

  return (
    <Box maxWidth="440px" mx="auto" px="4" py="6">
      <Card>
        <Heading as="h1" fontSize="heading.3" fontWeight="heading.1" mb="2">
          {t('notFound.title')}
        </Heading>
        <Link to="/">
          <Text as="span" fontSize="text.small" color="fill.brand" fontWeight="text.alternative">
            {t('notFound.link')}
          </Text>
        </Link>
      </Card>
    </Box>
  );
}
