import {useEffect, useState} from 'react';
import {fetchData} from '../utils/fetchData';

const Profile = () => {
  const [user, setUser] = useState({});
  useEffect(() => {
    const getUserInfo = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        console.group('Token not found');
        return;
      }
      try {
        const result = await fetchData(
          `${import.meta.env.VITE_AUTH_API}/users/token`,
          {headers: {Authorization: `Bearer ${token}`}},
        );
        const user = result.user;
        console.log('profile user:', user);
        setUser(user);
      } catch (error) {
        console.error(error.message);
      }
    };
    getUserInfo();
  }, []);
  return (
    <section className="mx-auto my-8 w-[calc(100%-2rem)] max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 shadow-[var(--shadow)] sm:p-8">
      <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-h)] sm:text-3xl">
        User {user.username}
      </h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        <li className="flex flex-col gap-1 rounded-xl bg-[var(--code-bg)] p-4">
          <span className="text-sm font-semibold text-[var(--text)]">
            Registered
          </span>
          <span className="break-words text-[var(--text-h)]">
            {user.created_at}
          </span>
        </li>
        <li className="flex flex-col gap-1 rounded-xl bg-[var(--code-bg)] p-4">
          <span className="text-sm font-semibold text-[var(--text)]">Email</span>
          <span className="break-words text-[var(--text-h)]">{user.email}</span>
        </li>
        <li className="flex flex-col gap-1 rounded-xl bg-[var(--code-bg)] p-4 sm:col-span-2">
          <span className="text-sm font-semibold text-[var(--text)]">
            User level
          </span>
          <span className="break-words text-[var(--text-h)]">
            {user.level_name}
          </span>
        </li>
      </ul>
    </section>
  );
};

export default Profile;
