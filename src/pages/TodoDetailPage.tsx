import {Box, Flex, Text} from '@chakra-ui/react';
import {useTranslation} from 'react-i18next';
import {useNavigate, useParams} from 'react-router-dom';
import {deleteTodo, setTodoCompleted} from '../api/todos';
import type {Todo} from '../api/types';
import iconForward from '../assets/icons/icon-forward.svg';
import {AsyncView} from '../components/AsyncView';
import {Button} from '../components/Button';
import {Card} from '../components/Card';
import {Checkbox} from '../components/Checkbox';
import {Icon} from '../components/Icon';
import {PageHeader} from '../components/PageHeader';
import {showError} from '../components/Toaster';
import {useTodo} from '../hooks/useTodos';

export function TodoDetailPage() {
  const {t} = useTranslation();
  const navigate = useNavigate();
  const {key = ''} = useParams();
  const {state, reload, retry} = useTodo(key);

  const toggle = (todo: Todo) =>
    setTodoCompleted(todo.key, !todo.completed).then(reload, showError);
  const remove = (todo: Todo) => deleteTodo(todo.key).then(() => navigate('/'), showError);

  return (
    <Card>
      <AsyncView state={state} onRetry={retry}>
        {(todo) => (
          <>
            <PageHeader title={todo.title} todoKey={todo.key} backTo="/" />
            <Text
              fontSize="text.small"
              whiteSpace="pre-wrap"
              overflowWrap="anywhere"
              mb="6"
              color={todo.description ? 'text.primary' : 'text.tertiary'}
            >
              {todo.description ?? t('todo.noDescription')}
            </Text>
            <Flex align="center" gap="3" wrap="wrap">
              <Button onClick={() => navigate(`/todos/${todo.key}/edit`)}>
                {t('todo.edit')}
                <Icon src={iconForward} />
              </Button>
              <Flex
                as="label"
                align="center"
                gap="2"
                px="2"
                fontSize="text.small"
                fontWeight="text.alternative"
                cursor="pointer"
              >
                <Checkbox
                  checked={todo.completed}
                  onChange={() => toggle(todo)}
                  label={todo.completed ? t('todo.incomplete') : t('todo.markCompleted')}
                />
                <Box as="span">
                  {todo.completed ? t('todo.incomplete') : t('todo.markCompleted')}
                </Box>
              </Flex>
              <Button tone="danger" onClick={() => remove(todo)}>
                {t('todo.delete')}
              </Button>
            </Flex>
          </>
        )}
      </AsyncView>
    </Card>
  );
}
