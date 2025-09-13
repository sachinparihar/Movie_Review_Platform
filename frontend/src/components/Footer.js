import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { FaGithub, FaTwitter, FaLinkedin, FaEnvelope } from "react-icons/fa";

const FooterContainer = styled.footer`
  background: var(--gradient-surface);
  border-top: 1px solid var(--border-color);
  padding: 3rem 0 1rem;
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const FooterSection = styled.div`
  h3 {
    color: var(--text-primary);
    font-size: 1.2rem;
    font-weight: 600;
    margin-bottom: 1rem;
  }
  
  p {
    color: var(--text-secondary);
    line-height: 1.6;
    margin-bottom: 1rem;
  }
`;

const FooterLinks = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const FooterLink = styled.li`
  margin-bottom: 0.5rem;
  
  a {
    color: var(--text-secondary);
    text-decoration: none;
    transition: color 0.3s ease;
    
    &:hover {
      color: var(--primary-color);
    }
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: var(--surface-color);
  border-radius: 50%;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    background: var(--primary-color);
    color: white;
    transform: translateY(-2px);
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid var(--border-color);
  padding-top: 2rem;
  text-align: center;
  color: var(--text-muted);
  
  p {
    margin: 0;
    font-size: 0.9rem;
  }
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--primary-color);
  text-decoration: none;
  margin-bottom: 1rem;
  display: inline-block;
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterGrid>
          <FooterSection>
            <Logo to="/">MovieReview</Logo>
            <p>
              Your ultimate destination for movie reviews, ratings, and recommendations. 
              Discover new films and share your passion with fellow movie enthusiasts.
            </p>
            <SocialLinks>
              <SocialLink href="#" aria-label="GitHub">
                <FaGithub />
              </SocialLink>
              <SocialLink href="#" aria-label="Twitter">
                <FaTwitter />
              </SocialLink>
              <SocialLink href="#" aria-label="LinkedIn">
                <FaLinkedin />
              </SocialLink>
              <SocialLink href="#" aria-label="Email">
                <FaEnvelope />
              </SocialLink>
            </SocialLinks>
          </FooterSection>
          
          <FooterSection>
            <h3>Quick Links</h3>
            <FooterLinks>
              <FooterLink>
                <Link to="/movies">Browse Movies</Link>
              </FooterLink>
              <FooterLink>
                <Link to="/movies?featured=true">Featured Movies</Link>
              </FooterLink>
              <FooterLink>
                <Link to="/movies?trending=true">Trending Movies</Link>
              </FooterLink>
              <FooterLink>
                <Link to="/register">Join Community</Link>
              </FooterLink>
            </FooterLinks>
          </FooterSection>
          
          <FooterSection>
            <h3>Support</h3>
            <FooterLinks>
              <FooterLink>
                <a href="#help">Help Center</a>
              </FooterLink>
              <FooterLink>
                <a href="#contact">Contact Us</a>
              </FooterLink>
              <FooterLink>
                <a href="#privacy">Privacy Policy</a>
              </FooterLink>
              <FooterLink>
                <a href="#terms">Terms of Service</a>
              </FooterLink>
            </FooterLinks>
          </FooterSection>
          
          <FooterSection>
            <h3>About</h3>
            <FooterLinks>
              <FooterLink>
                <a href="#about">About Us</a>
              </FooterLink>
              <FooterLink>
                <a href="#careers">Careers</a>
              </FooterLink>
              <FooterLink>
                <a href="#press">Press</a>
              </FooterLink>
              <FooterLink>
                <a href="#blog">Blog</a>
              </FooterLink>
            </FooterLinks>
          </FooterSection>
        </FooterGrid>
        
        <FooterBottom>
          <p>
            &copy; {new Date().getFullYear()} MovieReview Platform. All rights reserved.
          </p>
        </FooterBottom>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;
