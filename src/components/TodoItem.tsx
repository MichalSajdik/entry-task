import {Box, Flex, Menu, Portal, Text, chakra} from '@chakra-ui/react';
import {useTranslation} from 'react-i18next';
import {Link, useNavigate} from 'react-router-dom';
import type {Todo} from '../api/types';
import iconMore from '../assets/icons/icon-more.svg';
import {Checkbox} from './Checkbox';
import {Icon} from './Icon';
import {TodoKey} from './TodoKey';

// The title link stretches over the whole row, so the row is clickable without nesting controls.
const RowLink = chakra(Link, {
  base: {
    _after: {content: '""', position: 'absolute', inset: 0},
  },
});

type TodoItemProps = {
  todo: Todo;
  onToggle: (todo: Todo) => void;
  onDelete: (todo: Todo) => void;
};

export function TodoItem({todo, onToggle, onDelete}: TodoItemProps) {
  const {t} = useTranslation();
  const navigate = useNavigate();

  return (
    <Flex as="li" position="relative" align="flex-start" gap="3" py="3" listStyleType="none">
      <Box position="relative" zIndex={1} mt="0.5">
        <Checkbox
          checked={todo.completed}
          onChange={() => onToggle(todo)}
          label={t('todos.toggle', {title: todo.title})}
        />
      </Box>

      <Box flex="1" minWidth="0">
        <Text
          fontSize="text.small"
          fontWeight="text.alternative"
          color={todo.completed ? 'text.tertiary' : 'text.primary'}
          overflowWrap="anywhere"
        >
          <RowLink to={`/todos/${todo.key}`}>{todo.title}</RowLink>{' '}
          <Box as="span" ml="2">
            <TodoKey value={todo.key} />
          </Box>
        </Text>
        {todo.description && (
          <Text
            fontSize="12px"
            color="text.tertiary"
            lineClamp="2"
            overflowWrap="anywhere"
            mt="0.5"
          >
            {todo.description}
          </Text>
        )}
      </Box>

      <Menu.Root positioning={{placement: 'bottom-end'}}>
        <Menu.Trigger asChild>
          <chakra.button
            type="button"
            aria-label={t('todos.actions', {title: todo.title})}
            position="relative"
            zIndex={1}
            px="2"
            py="1"
            borderRadius="6px"
            color="text.secondary"
            cursor="pointer"
            _hover={{bg: 'fill.gray'}}
          >
            <Icon src={iconMore} />
          </chakra.button>
        </Menu.Trigger>
        <Portal>
          <Menu.Positioner>
            <Menu.Content
              minWidth="150px"
              p="1"
              bg="fill.white"
              borderRadius="8px"
              boxShadow="0 4px 16px rgba(0, 17, 65, 0.18)"
              fontSize="text.small"
            >
              <Menu.Item value="toggle" onClick={() => onToggle(todo)}>
                {todo.completed ? t('todo.incomplete') : t('todo.complete')}
              </Menu.Item>
              <Menu.Item value="edit" onClick={() => navigate(`/todos/${todo.key}/edit`)}>
                {t('todo.edit')}
              </Menu.Item>
              <Menu.Item value="delete" color="text.danger" onClick={() => onDelete(todo)}>
                {t('todo.delete')}
              </Menu.Item>
            </Menu.Content>
          </Menu.Positioner>
        </Portal>
      </Menu.Root>
    </Flex>
  );
}
