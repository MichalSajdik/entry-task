import {Field, Input, Text, Textarea, type InputProps, type TextareaProps} from '@chakra-ui/react';
import type {ReactNode} from 'react';

const controlStyle = {
  bg: 'fill.white',
  borderColor: 'border.gray',
  borderRadius: '4px',
  fontSize: 'text.small',
  px: '3',
  py: '2.5',
  height: 'auto',
  focusVisibleRing: 'none',
  _focusVisible: {borderColor: 'border.brand', boxShadow: 'none', outline: 'none'},
  _invalid: {borderColor: 'border.danger', boxShadow: 'none'},
} as const;

export const TextInput = (props: InputProps) => <Input {...controlStyle} {...props} />;

export const TextArea = (props: TextareaProps) => (
  <Textarea {...controlStyle} minHeight="96px" resize="vertical" {...props} />
);

type FormFieldProps = {
  label: string;
  required?: boolean;
  /** Validation message; its presence marks the field as invalid. */
  error?: string;
  children: ReactNode;
};

/** Label, control and error message; the control must be a Chakra input rendered as a child. */
export function FormField({label, required, error, children}: FormFieldProps) {
  return (
    <Field.Root invalid={!!error} gap="1" mb="4">
      <Field.Label fontSize="12px" fontWeight="text.base" mb="0">
        {required && (
          <Text as="span" color="text.danger">
            *
          </Text>
        )}{' '}
        {label}
      </Field.Label>
      {children}
      <Field.ErrorText fontSize="12px" color="text.danger">
        {error}
      </Field.ErrorText>
    </Field.Root>
  );
}
