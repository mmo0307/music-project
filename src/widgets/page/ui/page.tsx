import type { FC } from 'react';
import type { IPage } from '../model';

const Page: FC<IPage> = ({ id, title, children }) => {
  return (
    <main
      id={id}
      title={title}
    >
      {children}
    </main>
  );
};

export { Page };
