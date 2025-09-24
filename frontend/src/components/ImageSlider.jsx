import React from 'react';
import { Carousel, Container } from 'react-bootstrap';

function ImageSlider() {
  return (
    <Container className="my-4">
      <Carousel>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://via.placeholder.com/800x200?text=Learn+About+Fundamental+Rights"
            alt="First slide"
          />
          <Carousel.Caption>
            <h3>Fundamental Rights [cite: 16]</h3>
            <p>Know the rights that protect you.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://via.placeholder.com/800x200?text=Understand+Your+Duties"
            alt="Second slide"
          />
          <Carousel.Caption>
            <h3>Fundamental Duties [cite: 18]</h3>
            <p>Contribute to the nation as a responsible citizen.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </Container>
  );
}

export default ImageSlider;