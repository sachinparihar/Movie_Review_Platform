import React from "react";
import styled from "styled-components";

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem;
`;

const Title = styled.h1`
  font-size: 3rem;
  color: var(--text-primary);
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: var(--text-secondary);
  margin-bottom: 2rem;
`;

const MovieDetail = () => {
  return (
    <Container>
      <Title>Movie Detail Page</Title>
      <Subtitle>Individual movie page with details, trailers, cast, and reviews will be implemented here</Subtitle>
    </Container>
  );
};

export default MovieDetail;
