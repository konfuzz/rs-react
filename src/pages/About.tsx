import { Navbar } from '../components/Navbar/Navbar';

export function About() {
  return (
    <>
      <Navbar />
      <main>
        <h1>About</h1>
        <p>
          Created by <a href="https://github.com/konfuzz">konfuzz</a>
        </p>
        <p>
          As part of the <a href="https://rs.school/courses/reactjs">React course at RS School</a>
        </p>
      </main>
    </>
  );
}
