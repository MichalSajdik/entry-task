import {Text} from '@chakra-ui/react';

export function TodoKey({value}: {value: string}) {
  return (
    <Text as="span" fontFamily="mono" fontSize="11px" color="text.tertiary" flexShrink={0}>
      {value}
    </Text>
  );
}
