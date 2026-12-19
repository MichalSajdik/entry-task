import {Box} from '@chakra-ui/react';

type IconProps = {
  /** URL of an SVG file (imported asset). It is painted with the current text color. */
  src: string;
  size?: string;
};

export function Icon({src, size = '16px'}: IconProps) {
  const image = `url("${src}")`;

  return (
    <Box
      as="span"
      aria-hidden
      display="inline-block"
      flexShrink={0}
      width={size}
      height={size}
      bg="currentColor"
      style={{
        maskImage: image,
        maskSize: 'contain',
        maskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskImage: image,
        WebkitMaskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
      }}
    />
  );
}
