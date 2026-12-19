import {chakra} from '@chakra-ui/react';
import iconCheck from '../assets/icons/icon-check.svg';
import {Icon} from './Icon';

type CheckboxProps = {
  checked: boolean;
  onChange: () => void;
  label: string;
};

/** Round checkbox from the prototype. Rendered as a button so it works with keyboard and screen readers. */
export function Checkbox({checked, onChange, label}: CheckboxProps) {
  return (
    <chakra.button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      display="grid"
      placeItems="center"
      flexShrink={0}
      width="20px"
      height="20px"
      borderRadius="full"
      borderWidth="1.5px"
      borderColor={checked ? 'fill.brand' : 'border.gray'}
      bg={checked ? 'fill.brand' : 'fill.white'}
      color="text.white"
      cursor="pointer"
    >
      {checked && <Icon src={iconCheck} size="14px" />}
    </chakra.button>
  );
}
