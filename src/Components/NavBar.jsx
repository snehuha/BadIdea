import React from 'react'
import styled from 'styled-components';

const NavBar = () => {
  return (
    <Nav>
        <h1>BadIdea</h1>
    </Nav>
  )
}

export default NavBar;
const Nav = styled.nav`
  position: fixed;
  top: 20px;
  left: 20px;
  z-index: 100;

  h1 {
    margin: 0;
    color: #f000dc;
    font-size: 2.5rem;
  }
`;