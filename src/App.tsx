import { Container } from './components/Container';
import { Heading } from './components/Heading';
import { Logo } from './components/Logo';

import './styles/global.css';
import './styles/theme.css';

export function App() {
  return (
    <>
      <Container>
        <Logo />
      </Container>
      <Container>
        <section>
          <Heading>Menu</Heading>
        </section>
      </Container>
      <Container>
        <section>
          <Heading>Formulario</Heading>
        </section>
      </Container>
      <Container>
        <section>
          <Heading>Footer</Heading>
        </section>
      </Container>
    </>
  );
}
