import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import styled from "styled-components";
import { FaSearch, FaUser, FaHeart, FaBars, FaTimes } from "react-icons/fa";
import { logout } from "../store/slices/authSlice";

const NavbarContainer = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: var(--gradient-surface);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border-color);
  z-index: 1000;
  padding: 1rem 0;
`;

const NavContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled(Link)`
  font-size: 1.8rem;
  font-weight: bold;
  color: var(--primary-color);
  text-decoration: none;
  
  &:hover {
    color: var(--primary-dark);
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 768px) {
    display: ${props => props.$isOpen ? "flex" : "none"};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--surface-color);
    flex-direction: column;
    padding: 1rem;
    border-top: 1px solid var(--border-color);
  }
`;

const NavLink = styled(Link)`
  color: var(--text-secondary);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;

  &:hover {
    color: var(--text-primary);
  }
`;

const SearchContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const SearchInput = styled.input`
  background: var(--surface-color);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 0.5rem 2.5rem 0.5rem 1rem;
  color: var(--text-primary);
  font-size: 0.9rem;
  min-width: 250px;

  &::placeholder {
    color: var(--text-muted);
  }

  @media (max-width: 768px) {
    min-width: 200px;
  }
`;

const SearchButton = styled.button`
  position: absolute;
  right: 0.5rem;
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 0.25rem;

  &:hover {
    color: var(--primary-color);
  }
`;

const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const UserMenu = styled.div`
  position: relative;
`;

const UserButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: none;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 0.5rem;
  border-radius: var(--radius-md);
  transition: all 0.3s ease;

  &:hover {
    background: var(--surface-color);
    color: var(--text-primary);
  }
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  background: var(--surface-color);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  min-width: 150px;
  padding: 0.5rem 0;
  display: ${props => props.$isOpen ? "block" : "none"};
  box-shadow: var(--shadow-lg);
`;

const DropdownItem = styled.button`
  width: 100%;
  text-align: left;
  padding: 0.75rem 1rem;
  color: var(--text-secondary);
  background: none;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: var(--background-color);
    color: var(--text-primary);
  }
`;

const MobileToggle = styled.button`
  display: none;
  background: none;
  border: none;
  color: var(--text-primary);
  font-size: 1.5rem;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

const AuthButtons = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

const AuthButton = styled(Link)`
  padding: 0.5rem 1rem;
  border-radius: var(--radius-md);
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;

  &.login {
    color: var(--text-primary);
    border: 1px solid var(--border-color);
    
    &:hover {
      background: var(--surface-color);
    }
  }

  &.register {
    background: var(--gradient-primary);
    color: white;
    
    &:hover {
      opacity: 0.9;
    }
  }
`;

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/movies?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    setUserMenuOpen(false);
    navigate("/");
  };

  return (
    <NavbarContainer>
      <NavContent>
        <Logo to="/">MovieReview</Logo>
        
        <NavLinks $isOpen={mobileMenuOpen}>
          <NavLink to="/movies">Movies</NavLink>
          <SearchContainer>
            <form onSubmit={handleSearch}>
              <SearchInput
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <SearchButton type="submit">
                <FaSearch />
              </SearchButton>
            </form>
          </SearchContainer>
        </NavLinks>

        <UserSection>
          {isAuthenticated ? (
            <>
              <Link to="/watchlist">
                <FaHeart color="var(--primary-color)" />
              </Link>
              <UserMenu>
                <UserButton onClick={() => setUserMenuOpen(!userMenuOpen)}>
                  <FaUser />
                  {user?.username}
                </UserButton>
                <DropdownMenu isOpen={userMenuOpen}>
                  <DropdownItem onClick={() => { navigate("/profile"); setUserMenuOpen(false); }}>
                    Profile
                  </DropdownItem>
                  <DropdownItem onClick={handleLogout}>
                    Logout
                  </DropdownItem>
                </DropdownMenu>
              </UserMenu>
            </>
          ) : (
            <AuthButtons>
              <AuthButton to="/login" className="login">
                Login
              </AuthButton>
              <AuthButton to="/register" className="register">
                Sign Up
              </AuthButton>
            </AuthButtons>
          )}
        </UserSection>

        <MobileToggle onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </MobileToggle>
      </NavContent>
    </NavbarContainer>
  );
};

export default Navbar;
