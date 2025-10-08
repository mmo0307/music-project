import { Button } from '@/shared/ui';
import { useCallback } from 'react';
import { useLogoutMutation } from '@/entities/auth';

const LogoutButton = () => {
  const { mutate } = useLogoutMutation();

  const onLoginClick = useCallback(() => {
    mutate();
  }, [mutate]);

  return <Button onClick={onLoginClick}>Logout</Button>;
};

export { LogoutButton };
