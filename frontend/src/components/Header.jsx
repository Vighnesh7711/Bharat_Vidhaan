import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import logo from '../assets/your_logo.png'; // <-- 1. Import your logo

function Header() {
  return (
    <Navbar bg="primary" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/dashboard">
         <img
            src={logo} // <-- 2. Use the imported logo
            width="30"
            height="30"
            className="d-inline-block align-top"
            alt="App logo"
          />{' '}
          Nagrik Aur Samvidhan
        </Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link href="#profile">Profile</Nav.Link>
          <Nav.Link as={Link} to="/login">Logout</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default Header;