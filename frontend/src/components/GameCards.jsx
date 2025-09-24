import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// Game data based on the provided document
const games = [
  { 
    title: 'Quiz/Trivia Mode', 
    text: 'Answer multiple-choice questions against the clock.', 
    imgSrc: 'https://via.placeholder.com/300x200?text=Quiz', 
    link: '/quiz' 
  },
  { 
    title: 'Spin the Wheel', 
    text: 'Spin for random questions and facts about the Constitution.', 
    imgSrc: 'https://via.placeholder.com/300x200?text=Wheel', 
    link: '#' 
  },
  { 
    title: 'Board Game', 
    text: 'Play a Snake & Ladder style game with challenge cards.', 
    imgSrc: 'https://via.placeholder.com/300x200?text=Board+Game', 
    link: '#' 
  },
  { 
    title: 'Scenario Role Play', 
    text: 'Make choices as a citizen based on your rights and duties.', 
    imgSrc: 'https://via.placeholder.com/300x200?text=Role+Play', 
    link: '#' 
  }
];

export default function GameCards() {
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Choose a Game to Start Learning!</h2>
      <Row xs={1} md={2} lg={4} className="g-4">
        {games.map((game, idx) => (
          <Col key={idx}>
            <Card className="h-100 text-center shadow-sm">
              <Card.Img variant="top" src={game.imgSrc} />
              <Card.Body className="d-flex flex-column">
                <Card.Title>{game.title}</Card.Title>
                <Card.Text>{game.text}</Card.Text>
                <Button 
                  as={Link} 
                  to={game.link} 
                  variant="success" 
                  className="mt-auto"
                >
                  Play Now
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}