import { Outlet } from 'react-router';
import { Navbar } from '../components/Navbar/Navbar';

export function Main() {
  return (
    <>
      <Navbar />
      <main>
        <h1>Main</h1>
        <Outlet />
      </main>
    </>
  );
}
