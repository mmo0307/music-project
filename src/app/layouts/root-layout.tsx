import { Outlet } from '@tanstack/react-router';
import { withTheme } from '@/app/providers/theme-provider.tsx';
import { AccountBar } from '@/features/auth';

const Layout = () => {
  return (
    <>
      <AccountBar />
      <Outlet />
    </>
  );
};

const RootLayout = withTheme(Layout);

export { RootLayout };
