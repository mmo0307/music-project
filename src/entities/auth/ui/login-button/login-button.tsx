import { Button } from '@/shared/ui';
import { useCallback } from 'react';
import { useLoginMutation } from '@/entities/auth';

const LoginButton = () => {
  const callbackUrl = 'http://localhost:5173/oauth-callback';

  const { mutate } = useLoginMutation();

  const oauthMessage = useCallback(
    (event: MessageEvent) => {
      window.removeEventListener('message', oauthMessage);

      if (event.origin !== document.location.origin) {
        console.log('origin is not equal');

        return;
      }

      const code = event.data.code;

      console.log('code=>', code);

      mutate({ code });
    },
    [mutate]
  );

  const onLoginClick = useCallback(() => {
    window.addEventListener('message', oauthMessage);

    window.open(
      `https://musicfun.it-incubator.app/api/1.0/auth/oauth-redirect?callbackUrl=${callbackUrl}`,
      'apihub-oauth2',
      `width=600,height=600`
    );
  }, [oauthMessage]);

  return <Button onClick={onLoginClick}>Login</Button>;
};

export { LoginButton };
