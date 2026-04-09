import clsx from 'clsx';

import styles from './SeolbongPostbox.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface SeolbongPostboxProps extends ComponentPropsWithRef<'div'> {
  editorContent: TrustedHTML | string;
}

export const SeolbongPostbox = ({
  className,
  editorContent,
  ...rest
}: SeolbongPostboxProps) => {
  const classNames = clsx(
    styles['seolbong-postbox'],
    'board-editor-content',
    className,
  );

  return (
    <div
      className={classNames}
      dangerouslySetInnerHTML={{ __html: editorContent }}
      {...rest}
    />
  );
};
