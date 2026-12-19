export type User = {
  username: string;
};

export type Todo = {
  key: string;
  title: string;
  description: string | null;
  completed: boolean;
  createdAt: string;
};

export type TodoInput = {
  title: string;
  description: string;
};

export type Credentials = {
  username: string;
  password: string;
};
