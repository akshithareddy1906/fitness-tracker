import React, { useState } from "react";
import styled from "styled-components";
import LogoImg from "../utils/Images/Logo.png";
import { Link as LinkR, NavLink } from "react-router-dom";
import { MenuRounded } from "@mui/icons-material";
import { Avatar } from "@mui/material";
import { useDispatch } from "react-redux";
import { logout } from "../redux/reducers/userSlice";

/* ---------- styled components ---------- */

const Nav = styled.div`
  background-color: ${({ theme }) => theme.bg};
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid ${({ theme }) => theme.text_secondary + 20};
`;

const NavContainer = styled.div`
  width: 100%;
  max-width: 1400px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const NavLogo = styled(LinkR)`
  display: flex;
  align-items: center;
  gap: 16px;
  font-weight: 600;
  font-size: 18px;
  text-decoration: none;
  color: ${({ theme }) => theme.text_primary};
`;

const Logo = styled.img`
  height: 42px;
`;

const MobileIcon = styled.div`
  color: ${({ theme }) => theme.text_primary};
  display: none;

  @media screen and (max-width: 768px) {
    display: flex;
    cursor: pointer;
  }
`;

const NavItems = styled.ul`
  display: flex;
  gap: 32px;
  list-style: none;

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

const Navlink = styled(NavLink)`
  color: ${({ theme }) => theme.text_primary};
  text-decoration: none;
  font-weight: 500;

  &:hover {
    color: ${({ theme }) => theme.primary};
  }

  &.active {
    color: ${({ theme }) => theme.primary};
    border-bottom: 2px solid ${({ theme }) => theme.primary};
  }
`;

const UserContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const TextButton = styled.div`
  color: ${({ theme }) => theme.secondary};
  cursor: pointer;
  font-weight: 600;

  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

/* 🔥 TRANSIENT PROP FIX */
const MobileMenu = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 16px;
  list-style: none;
  width: 90%;
  padding: 16px 40px 24px;
  background: ${({ theme }) => theme.bg};
  position: absolute;
  top: 80px;
  right: 0;

  transform: ${({ $isOpen }) =>
    $isOpen ? "translateY(0)" : "translateY(-120%)"};

  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  z-index: ${({ $isOpen }) => ($isOpen ? 1000 : -1)};
  transition: all 0.4s ease-in-out;

  border-radius: 0 0 20px 20px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
`;

/* ---------- component ---------- */

const Navbar = ({ currentUser }) => {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    setIsOpen(false);
  };

  return (
    <Nav>
      <NavContainer>
        <MobileIcon onClick={() => setIsOpen(!isOpen)}>
          <MenuRounded />
        </MobileIcon>

        <NavLogo to="/">
          <Logo src={LogoImg} />
          Fittrack
        </NavLogo>

        {/* Mobile Menu */}
        <MobileMenu $isOpen={isOpen}>
          <Navlink to="/" onClick={() => setIsOpen(false)}>
            Dashboard
          </Navlink>
          <Navlink to="/workouts" onClick={() => setIsOpen(false)}>
            Workouts
          </Navlink>
          <Navlink to="/tutorials" onClick={() => setIsOpen(false)}>
            Tutorials
          </Navlink>
          <Navlink to="/blogs" onClick={() => setIsOpen(false)}>
            Blogs
          </Navlink>
          <Navlink to="/contact" onClick={() => setIsOpen(false)}>
            Contact
          </Navlink>
        </MobileMenu>

        {/* Desktop Menu */}
        <NavItems>
          <Navlink to="/">Dashboard</Navlink>
          <Navlink to="/workouts">Workouts</Navlink>
          <Navlink to="/tutorials">Tutorials</Navlink>
          <Navlink to="/blogs">Blogs</Navlink>
          <Navlink to="/contact">Contact</Navlink>
        </NavItems>

        <UserContainer>
          <Avatar src={currentUser?.img}>
            {currentUser?.name?.[0]}
          </Avatar>
          <TextButton onClick={handleLogout}>Logout</TextButton>
        </UserContainer>
      </NavContainer>
    </Nav>
  );
};

export default Navbar;
