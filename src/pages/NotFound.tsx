import { Navbar } from '../components/Navbar/Navbar';

export function NotFound() {
  return (
    <>
      <Navbar />
      <h1>Page not found</h1>
      <p>
        The link might be broken, or the page may have moved. Check the URL or head back to where
        you started.
      </p>
      <button onClick={() => window.history.back()}>Back</button>
    </>
  );
}
