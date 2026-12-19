import {canSaveTodoForm, isTodoFormDirty, isTodoFormValid} from './todoForm';

const saved = {title: 'Buy milk', description: 'Two litres'};

describe('isTodoFormValid', () => {
  it('requires a non-blank title', () => {
    expect(isTodoFormValid({title: 'Buy milk', description: ''})).toBe(true);
    expect(isTodoFormValid({title: '', description: 'text'})).toBe(false);
    expect(isTodoFormValid({title: '   ', description: 'text'})).toBe(false);
  });
});

describe('isTodoFormDirty', () => {
  it('is false for the saved values', () => {
    expect(isTodoFormDirty(saved, saved)).toBe(false);
  });

  it('is true when the title or the description changed', () => {
    expect(isTodoFormDirty({...saved, title: 'Buy oat milk'}, saved)).toBe(true);
    expect(isTodoFormDirty({...saved, description: ''}, saved)).toBe(true);
  });

  it('is false again once the edits are reverted', () => {
    const edited = {...saved, title: 'Buy oat milk'};

    expect(isTodoFormDirty(edited, saved)).toBe(true);
    expect(isTodoFormDirty({...edited, title: 'Buy milk'}, saved)).toBe(false);
  });

  it('ignores surrounding whitespace', () => {
    expect(isTodoFormDirty({title: '  Buy milk ', description: 'Two litres  '}, saved)).toBe(false);
  });
});

describe('canSaveTodoForm', () => {
  it('needs a valid form that differs from the saved values', () => {
    expect(canSaveTodoForm(saved, saved)).toBe(false);
    expect(canSaveTodoForm({...saved, title: ''}, saved)).toBe(false);
    expect(canSaveTodoForm({...saved, title: 'Buy oat milk'}, saved)).toBe(true);
  });

  it('allows creating once a title is typed', () => {
    const empty = {title: '', description: ''};

    expect(canSaveTodoForm(empty, empty)).toBe(false);
    expect(canSaveTodoForm({title: 'New', description: ''}, empty)).toBe(true);
  });
});
