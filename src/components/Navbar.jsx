import { Container, Nav, Navbar as BootstrapNavbar } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';

function Navbar() {
    return (
        <BootstrapNavbar expand="md" className="bg-white border-bottom py-3">
            <Container>
                <BootstrapNavbar.Brand as={NavLink} to="/">Student Management System</BootstrapNavbar.Brand>
                <BootstrapNavbar.Toggle aria-controls="main-navigation" />
                <BootstrapNavbar.Collapse id="main-navigation">
                    <Nav className="ms-auto gap-md-2">
                        <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
                        <Nav.Link as={NavLink} to="/students">Students</Nav.Link>
                        <Nav.Link >Favourites</Nav.Link>

                    </Nav>
                </BootstrapNavbar.Collapse>
            </Container>
        </BootstrapNavbar>
    );
}

export default Navbar;
