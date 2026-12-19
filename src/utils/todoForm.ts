export type TodoFormValues = {
  title: string;
  description: string;
};

export const emptyTodoForm: TodoFormValues = {title: '', description: ''};

/** A todo needs a title; the description is optional. */
export function isTodoFormValid(values: TodoFormValues): boolean {
  return values.title.trim() !== '';
}

/** Whether the values differ from the saved ones. Surrounding whitespace is not a change. */
export function isTodoFormDirty(values: TodoFormValues, saved: TodoFormValues): boolean {
  return (
    values.title.trim() !== saved.title.trim() ||
    values.description.trim() !== saved.description.trim()
  );
}

/** Saving is allowed only for a valid form that actually differs from the saved values. */
export function canSaveTodoForm(values: TodoFormValues, saved: TodoFormValues): boolean {
  return isTodoFormValid(values) && isTodoFormDirty(values, saved);
}
