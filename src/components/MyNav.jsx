import { Navbar, Nav, Container, Form } from 'react-bootstrap'

const MyNav = ({ searchQuery = '', onSearchChange = () => {} }) => (
  <Navbar bg="dark" variant="dark" expand="lg">
    <Container>
      <Navbar.Brand href="#">EpiBooks</Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="me-auto">
          <Nav.Link href="#">Home</Nav.Link>
          <Nav.Link href="#">About</Nav.Link>
          <Nav.Link href="#">Browse</Nav.Link>
        </Nav>
        <Form className="d-flex">
          <Form.Control
            type="search"
            placeholder="Cerca un libro..."
            className="me-2"
            aria-label="Search books"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </Form>
      </Navbar.Collapse>
    </Container>
  </Navbar>
)

export default MyNav
