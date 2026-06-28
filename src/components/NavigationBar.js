import { Navbar, Container, Nav, Form, FormControl } from "react-bootstrap";

const NavigationBar = ({ onSearch }) => {
  return (
    <div>
      <Navbar variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="/">YOMSFILM</Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#trending">TRENDING</Nav.Link>
              <Nav.Link href="#superhero">SUPERHERO</Nav.Link>
            </Nav>

            {/* Kolom Pencarian */}
            <Form className="d-flex">
              <FormControl
                type="search"
                placeholder="Cari film..."
                className="me-2"
                aria-label="Search"
                onChange={(e) => onSearch(e.target.value)}
              />
            </Form>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  );
};

export default NavigationBar;
