import {Box} from '@chakra-ui/react';
import type {ReactNode} from 'react';
import {Helmet} from 'react-helmet-async';
import {useTranslation} from 'react-i18next';
import {Navigate, Outlet, Route, Routes} from 'react-router-dom';
import {useAuth} from './auth/AuthProvider';
import {AsyncView} from './components/AsyncView';
import {PageLayout} from './components/PageLayout';
import {Toaster} from './components/Toaster';
import {LoginPage, RegisterPage} from './pages/CredentialsPage';
import {NotFoundPage} from './pages/NotFoundPage';
import {TodoDetailPage} from './pages/TodoDetailPage';
import {EditTodoPage, NewTodoPage} from './pages/TodoFormPage';
import {TodoListPage} from './pages/TodoListPage';

/** Signed-in pages only: anonymous visitors are sent to the login page. */
function RequireAuth() {
  const {state} = useAuth();

  return state.status === 'authenticated' ? <PageLayout /> : <Navigate to="/login" replace />;
}

/** Login and register only make sense while signed out. */
function GuestOnly() {
  const {state} = useAuth();

  return state.status === 'authenticated' ? <Navigate to="/" replace /> : <Outlet />;
}

/** Holds back the routes until we know whether the visitor has a session. */
function AuthGate({children}: {children: ReactNode}) {
  const {state, retry} = useAuth();

  if (state.status === 'loading' || state.status === 'error') {
    return (
      <Box maxWidth="440px" mx="auto" px="4" py="12">
        <AsyncView state={state} onRetry={retry}>
          {() => null}
        </AsyncView>
      </Box>
    );
  }

  return children;
}

function App() {
  const {i18n, t} = useTranslation();

  return (
    <>
      <Helmet
        titleTemplate={`%s - ${t('app.title')}`}
        defaultTitle={t('app.title')}
        htmlAttributes={{lang: i18n.language}}
      >
        <meta name="description" content={t('app.description')} />
      </Helmet>

      <AuthGate>
        <Routes>
          <Route element={<GuestOnly />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>
          <Route element={<RequireAuth />}>
            <Route index element={<TodoListPage />} />
            <Route path="/todos/new" element={<NewTodoPage />} />
            <Route path="/todos/:key" element={<TodoDetailPage />} />
            <Route path="/todos/:key/edit" element={<EditTodoPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthGate>
      <Toaster />
    </>
  );
}

export default App;
