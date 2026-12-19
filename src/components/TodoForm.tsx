import {Flex} from '@chakra-ui/react';
import {useState, type FormEvent} from 'react';
import {useTranslation} from 'react-i18next';
import iconForward from '../assets/icons/icon-forward.svg';
import {canSaveTodoForm, isTodoFormValid, type TodoFormValues} from '../utils/todoForm';
import {Button} from './Button';
import {Icon} from './Icon';
import {FormField, TextArea, TextInput} from './TextField';
import {showError} from './Toaster';

// Buttons fill the width on phones and shrink to their content from the `sm` breakpoint.
const buttonWidth = {base: '100%', sm: 'auto'};

type TodoFormProps = {
  /** The values currently stored on the server (empty for a new todo). */
  saved: TodoFormValues;
  submitLabel: string;
  /** Label of the secondary button: it restores `saved` when `onCancel` is not given. */
  secondaryLabel: string;
  onSubmit: (values: TodoFormValues) => Promise<void>;
  onCancel?: () => void;
};

/** Create/edit form. Saving stays disabled until the form is valid and differs from `saved`. */
export function TodoForm({saved, submitLabel, secondaryLabel, onSubmit, onCancel}: TodoFormProps) {
  const {t} = useTranslation();
  const [values, setValues] = useState(saved);
  const [titleTouched, setTitleTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const titleMissing = titleTouched && !isTodoFormValid(values);

  const discard = () => {
    setValues(saved);
    setTitleTouched(false);
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit({title: values.title.trim(), description: values.description.trim()});
    } catch (error) {
      showError(error);
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate>
      <FormField
        label={t('form.name')}
        required
        error={titleMissing ? t('auth.mandatory') : undefined}
      >
        <TextInput
          value={values.title}
          onChange={(event) => setValues({...values, title: event.target.value})}
          onBlur={() => setTitleTouched(true)}
        />
      </FormField>
      <FormField label={t('form.description')}>
        <TextArea
          value={values.description}
          onChange={(event) => setValues({...values, description: event.target.value})}
        />
      </FormField>
      <Flex justify="space-between" gap="3" mt="2" direction={{base: 'column-reverse', sm: 'row'}}>
        <Button type="button" tone="secondary" width={buttonWidth} onClick={onCancel ?? discard}>
          {secondaryLabel}
        </Button>
        <Button
          type="submit"
          width={buttonWidth}
          disabled={!canSaveTodoForm(values, saved) || submitting}
        >
          {submitLabel}
          <Icon src={iconForward} />
        </Button>
      </Flex>
    </form>
  );
}
