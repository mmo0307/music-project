import { LogoutButton, useMeQuery } from '@/entities/auth';
import { Link } from '@tanstack/react-router';

const CurrentUser = () => {
  const { data } = useMeQuery();

  return (
    <div className='flex gap-2.5'>
      <Link
        to='/playlists'
        activeOptions={{ exact: true }}
      >
        {data?.login}
      </Link>

      <LogoutButton />
    </div>
  );
};

export { CurrentUser };
