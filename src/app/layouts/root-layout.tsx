import { Outlet } from '@tanstack/react-router';
import { withTheme } from '@/app/providers/theme-provider.tsx';

const Layout = () => {
  return (
    <>
      <Outlet />
    </>
  );
};

const RootLayout = withTheme(Layout);

export { RootLayout };
