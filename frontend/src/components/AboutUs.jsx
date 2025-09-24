import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function AboutUs() {
  return (
    <Container fluid className="bg-light py-5">
      <Container>
        <Row>
          <Col>
            <h2 className="text-center mb-4">About "Nagrik Aur Samvidhan"</h2>
            <p className="text-center">
              Our mission is to make the Constitution of India understandable and engaging for citizens of all ages[cite: 3].
              Through this gamified educational tool, we simplify complex constitutional content into an interactive and accessible format[cite: 4, 8].
              We believe that by making learning about rights and duties fun, we can empower every citizen[cite: 85].
            </p>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default AboutUs;