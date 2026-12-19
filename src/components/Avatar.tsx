import {Box} from '@chakra-ui/react';
import {getInitials} from '../utils/todos';

export function Avatar({name}: {name: string}) {
  return (
    <Box
      display="grid"
      placeItems="center"
      width="24px"
      height="24px"
      borderRadius="full"
      bgGradient="to-br"
      gradientFrom="#c99a6b"
      gradientTo="#7a5233"
      color="text.white"
      fontSize="11px"
      aria-hidden
    >
      {getInitials(name)}
    </Box>
  );
}
