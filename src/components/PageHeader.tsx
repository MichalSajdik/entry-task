import {Flex, Heading, chakra} from '@chakra-ui/react';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router-dom';
import iconBackwards from '../assets/icons/icon-backwards.svg';
import {Icon} from './Icon';
import {TodoKey} from './TodoKey';

type PageHeaderProps = {
  title: string;
  todoKey?: string;
  /** Where the back button leads. */
  backTo: string;
};

/** Back button, title and (optional) todo key of the detail and form pages. */
export function PageHeader({title, todoKey, backTo}: PageHeaderProps) {
  const {t} = useTranslation();
  const navigate = useNavigate();

  return (
    <Flex align="center" gap="3" mb="6">
      <chakra.button
        type="button"
        aria-label={t('common.back')}
        onClick={() => navigate(backTo)}
        display="grid"
        placeItems="center"
        flexShrink={0}
        width="28px"
        height="28px"
        borderRadius="full"
        bg="fill.gray"
        cursor="pointer"
        _hover={{bg: 'fill.grayHover'}}
      >
        <Icon src={iconBackwards} />
      </chakra.button>
      <Heading
        as="h1"
        fontSize="heading.3"
        fontWeight="heading.1"
        minWidth="0"
        overflowWrap="anywhere"
      >
        {title}
      </Heading>
      {todoKey && <TodoKey value={todoKey} />}
    </Flex>
  );
}
