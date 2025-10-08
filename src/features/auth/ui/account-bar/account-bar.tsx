import { View } from '@/shared/ui';
import { CurrentUser, LoginButton, useMeQuery } from '@/entities/auth';

const AccountBar = () => {
  const { data, isLoading } = useMeQuery();

  if (isLoading) return <span>Loading...</span>;

  return (
    <div>
      <View.Condition if={!data}>
        <LoginButton />
      </View.Condition>

      <View.Condition if={Boolean(data)}>
        <CurrentUser />
      </View.Condition>
    </div>
  );
};

export { AccountBar };
