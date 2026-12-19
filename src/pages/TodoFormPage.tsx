import {useTranslation} from 'react-i18next';
import {useNavigate, useParams} from 'react-router-dom';
import {createTodo, updateTodo} from '../api/todos';
import {AsyncView} from '../components/AsyncView';
import {Card} from '../components/Card';
import {PageHeader} from '../components/PageHeader';
import {TodoForm} from '../components/TodoForm';
import {useTodo} from '../hooks/useTodos';
import {emptyTodoForm, type TodoFormValues} from '../utils/todoForm';

export function NewTodoPage() {
  const {t} = useTranslation();
  const navigate = useNavigate();

  return (
    <Card>
      <PageHeader title={t('form.newTitle')} backTo="/" />
      <TodoForm
        saved={emptyTodoForm}
        submitLabel={t('form.create')}
        secondaryLabel={t('form.cancel')}
        onCancel={() => navigate('/')}
        onSubmit={async (values) => {
          await createTodo(values);
          navigate('/');
        }}
      />
    </Card>
  );
}

export function EditTodoPage() {
  const {t} = useTranslation();
  const navigate = useNavigate();
  const {key = ''} = useParams();
  const {state, retry} = useTodo(key);

  return (
    <Card>
      <AsyncView state={state} onRetry={retry}>
        {(todo) => {
          const saved: TodoFormValues = {title: todo.title, description: todo.description ?? ''};

          return (
            <>
              <PageHeader title={todo.title} todoKey={todo.key} backTo={`/todos/${todo.key}`} />
              <TodoForm
                saved={saved}
                submitLabel={t('form.save')}
                secondaryLabel={t('form.discard')}
                onSubmit={async (values) => {
                  await updateTodo(todo.key, values);
                  navigate('/');
                }}
              />
            </>
          );
        }}
      </AsyncView>
    </Card>
  );
}
