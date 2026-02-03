import {Container, Nav, Navbar} from 'react-bootstrap';

function Header({setModalShow, order}) {
  return (
    <header>
        <Navbar bg="danger" variant="dark" expand="lg">
            <Container>
                <Navbar.Brand href="#home">Cocktail</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="#home">Home</Nav.Link>
                        <Nav.Link href="#link">Cocktails</Nav.Link>                    
                        <Nav.Link href="#link">Contact</Nav.Link>                    
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    </header>
  )
}

export default Header