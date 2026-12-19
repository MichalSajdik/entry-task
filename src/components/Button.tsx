import {Button as ChakraButton, type ButtonProps as ChakraButtonProps} from '@chakra-ui/react';

type Tone = 'primary' | 'secondary' | 'danger';

const tones: Record<Tone, ChakraButtonProps> = {
  primary: {bg: 'fill.brand', color: 'text.white', _hover: {bg: 'fill.brandHover'}},
  secondary: {bg: 'fill.gray', color: 'text.primary', _hover: {bg: 'fill.grayHover'}},
  danger: {bg: 'fill.gray', color: 'text.danger', _hover: {bg: 'fill.grayHover'}},
};

export type ButtonProps = ChakraButtonProps & {tone?: Tone};

/** Pill button in the prototype's three flavours. */
export function Button({tone = 'primary', ...props}: ButtonProps) {
  return (
    <ChakraButton
      variant="plain"
      height="auto"
      px="20px"
      py="10px"
      gap="2"
      borderRadius="button"
      fontSize="text.small"
      fontWeight="text.alternative"
      {...tones[tone]}
      {...props}
    />
  );
}
