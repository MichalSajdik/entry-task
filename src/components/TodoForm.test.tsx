import {ChakraProvider} from '@chakra-ui/react';
import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '../i18n/i18n';
import {system} from '../theme/system';
import {TodoForm} from './TodoForm';

const saved = {title: 'Buy milk', description: 'Two litres'};

function renderForm(values = saved) {
  render(
    <ChakraProvider value={system}>
      <TodoForm
        saved={values}
        submitLabel="Save changes"
        secondaryLabel="Discard changes"
        onSubmit={jest.fn()}
      />
    </ChakraProvider>
  );

  return {
    title: screen.getByRole('textbox', {name: /task name/i}),
    save: screen.getByRole('button', {name: /save changes/i}),
    discard: screen.getByRole('button', {name: /discard changes/i}),
  };
}

describe('TodoForm', () => {
  it('keeps Save disabled until the form differs from the saved values', async () => {
    const user = userEvent.setup();
    const {title, save} = renderForm();

    expect(save).toBeDisabled();

    await user.type(title, '!');
    expect(save).toBeEnabled();

    await user.type(title, '{Backspace}');
    expect(save).toBeDisabled();
  });

  it('keeps Save disabled while the title is empty', async () => {
    const user = userEvent.setup();
    const {title, save} = renderForm();

    await user.clear(title);
    await user.tab();

    expect(save).toBeDisabled();
    expect(await screen.findByText('The field is mandatory')).toBeInTheDocument();
  });

  it('restores the saved values on Discard', async () => {
    const user = userEvent.setup();
    const {title, save, discard} = renderForm();

    await user.type(title, ' and bread');
    await user.click(discard);

    expect(title).toHaveValue('Buy milk');
    expect(save).toBeDisabled();
  });
});
