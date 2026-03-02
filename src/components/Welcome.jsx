import { Alert, Container } from 'react-bootstrap';

const Welcome = () => (
  <Container className="mt-3">
    <h1>Benvenuti in EpiBooks!</h1>
    <Alert variant="info">
      Esplora la nostra vasta selezione di libri fantasy e non solo.
    </Alert>
  </Container>
);

export default Welcome;