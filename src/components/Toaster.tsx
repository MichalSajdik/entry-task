import {Toaster as ChakraToaster, Portal, Toast, createToaster} from '@chakra-ui/react';
import i18n from 'i18next';

export const toaster = createToaster({placement: 'top', pauseOnPageIdle: true});

/** Shows a failed request (or any error) to the user. */
export function showError(error: unknown) {
  toaster.create({
    type: 'error',
    description: error instanceof Error ? error.message : i18n.t('error.generic'),
  });
}

export function Toaster() {
  return (
    <Portal>
      <ChakraToaster toaster={toaster} insetInline="4">
        {(toast) => (
          <Toast.Root width={{md: 'sm'}}>
            <Toast.Indicator />
            <Toast.Description flex="1">{toast.description}</Toast.Description>
            <Toast.CloseTrigger />
          </Toast.Root>
        )}
      </ChakraToaster>
    </Portal>
  );
}
