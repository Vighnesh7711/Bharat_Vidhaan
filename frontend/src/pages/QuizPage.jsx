import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Header from '../components/Header';

function QuizPage() {
  return (
    <>
      <Header />
      <Container className="text-center mt-5">
        <h1>Quiz/Trivia Game</h1>
        <p>This is where the quiz game will be. Coming soon!</p>
        <Button as={Link} to="/dashboard">Go Back to Dashboard</Button>
      </Container>
    </>
  );
}

export default QuizPage;