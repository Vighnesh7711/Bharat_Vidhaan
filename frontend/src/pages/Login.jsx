import React from 'react';
import { Button, Container, Form, Card } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom'; // 1. Import useNavigate
import { FaSignInAlt } from 'react-icons/fa'; // Import an icon

function Login() {
  const navigate = useNavigate(); // 2. Initialize the hook

  const handleLogin = (e) => {
    e.preventDefault(); // Prevent the form from refreshing the page
    // In a real app, you would check credentials here
    navigate('/dashboard'); // 3. Navigate to the dashboard
  };

  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <Card style={{ width: '25rem' }}>
        <Card.Body>
          <h2 className="text-center mb-4">Log In</h2>
          {/* 4. Add the onSubmit handler to the form */}
          <Form onSubmit={handleLogin}>
            <Form.Group id="email" className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" required placeholder="Enter your email" />
            </Form.Group>
            <Form.Group id="password">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" required placeholder="Enter your password" />
            </Form.Group>
            <Button className="w-100 mt-4" type="submit">
              <FaSignInAlt className="me-2" /> Log In
            </Button>
          </Form>
          <div className="w-100 text-center mt-3">
            Need an account? <Link to="/signup">Sign Up</Link>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Login;