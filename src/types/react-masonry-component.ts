// types/react-masonry-component.d.ts
declare module 'react-masonry-component' {
  import * as React from 'react';

  export interface MasonryPropTypes {
    elementType?: string;
    options?: Record<string, unknown>;
    disableImagesLoaded?: boolean;
    updateOnEachImageLoad?: boolean | (() => void);
    className?: string;
    style?: React.CSSProperties;
  }

  const Masonry: React.ComponentClass<
    MasonryPropTypes & { children?: React.ReactNode }
  >;

  export default Masonry;
}
