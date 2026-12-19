import {Box, type BoxProps} from '@chakra-ui/react';

export function Card(props: BoxProps) {
  return (
    <Box
      bg="fill.white"
      borderRadius="16px"
      p={{base: '4', sm: '6'}}
      boxShadow="0 1px 2px rgba(0, 17, 65, 0.05)"
      {...props}
    />
  );
}
