import {Box} from '@chakra-ui/react';
import {Outlet} from 'react-router-dom';
import {TopBar} from './TopBar';

/** Frame of the signed-in pages: top bar plus the routed page below it. */
export function PageLayout() {
  return (
    <Box maxWidth="760px" mx="auto" px="4" pb="12">
      <TopBar />
      <Outlet />
    </Box>
  );
}
