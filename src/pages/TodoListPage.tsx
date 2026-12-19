import {Box, Flex, Heading, Image, Text} from '@chakra-ui/react';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router-dom';
import {deleteTodo, setTodoCompleted} from '../api/todos';
import type {Todo} from '../api/types';
import {useUser} from '../auth/AuthProvider';
import iconAdd from '../assets/icons/icon-add.svg';
import emptyState from '../assets/empty-state.svg';
import {AsyncView} from '../components/AsyncView';
import {Button} from '../components/Button';
import {Card} from '../components/Card';
import {Icon} from '../components/Icon';
import {TodoItem} from '../components/TodoItem';
import {showError} from '../components/Toaster';
import {useTodos} from '../hooks/useTodos';
import {splitTodos} from '../utils/todos';

function TodoSection({
  title,
  todos,
  ...handlers
}: {
  title: string;
  todos: Todo[];
  onToggle: (todo: Todo) => void;
  onDelete: (todo: Todo) => void;
}) {
  return (
    <Box as="section" mt="6">
      <Heading
        as="h2"
        fontSize="text.small"
        fontWeight="heading.2"
        pb="2"
        borderBottomWidth="1px"
        borderColor="fill.grayHover"
      >
        {title}
      </Heading>
      <Box as="ul">
        {todos.map((todo) => (
          <TodoItem key={todo.key} todo={todo} {...handlers} />
        ))}
      </Box>
    </Box>
  );
}

export function TodoListPage() {
  const {t} = useTranslation();
  const navigate = useNavigate();
  const user = useUser();
  const {state, reload, retry} = useTodos();

  const today = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const toggle = (todo: Todo) =>
    setTodoCompleted(todo.key, !todo.completed).then(reload, showError);
  const remove = (todo: Todo) => deleteTodo(todo.key).then(reload, showError);

  return (
    <Card>
      <Flex justify="space-between" align="flex-start" gap="3" mb="4">
        <Box>
          <Heading as="h1" fontSize="heading.3" fontWeight="heading.1" overflowWrap="anywhere">
            {t('todos.greeting', {name: user.username})}
          </Heading>
          <Text fontSize="text.small" color="text.tertiary">
            {today}
          </Text>
        </Box>
        <Button onClick={() => navigate('/todos/new')}>
          {t('todos.add')}
          <Icon src={iconAdd} />
        </Button>
      </Flex>

      <AsyncView state={state} onRetry={retry}>
        {(todos) => {
          const {open, completed} = splitTodos(todos);

          return (
            <>
              {open.length > 0 ? (
                <TodoSection
                  title={t('todos.todo')}
                  todos={open}
                  onToggle={toggle}
                  onDelete={remove}
                />
              ) : (
                <Flex direction="column" align="center" textAlign="center" pt="2" pb="4">
                  <Image src={emptyState} alt="" width="150px" />
                  <Text fontSize="text.small" fontWeight="text.alternative" mt="2">
                    {t('todos.emptyTitle')}
                  </Text>
                  <Text fontSize="12px" color="text.secondary">
                    {t('todos.emptyText')}
                  </Text>
                </Flex>
              )}
              {completed.length > 0 && (
                <TodoSection
                  title={t('todos.completed')}
                  todos={completed}
                  onToggle={toggle}
                  onDelete={remove}
                />
              )}
            </>
          );
        }}
      </AsyncView>
    </Card>
  );
}
