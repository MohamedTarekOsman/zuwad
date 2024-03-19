import React from 'react'
import { Container, Nav, NavDropdown, Navbar } from 'react-bootstrap'
import kid1 from '../../assets/OIP.png'
import { Link } from 'react-router-dom'
import { RiLogoutBoxLine } from 'react-icons/ri';
import { FaHome } from 'react-icons/fa';
import useSound from 'use-sound'
import click_sound from '../../assets/audio/click_sound.mp3'
import { MdStar } from 'react-icons/md';
import './Navbar.css'
const NavbarComponent = () => {
  const [play] = useSound(click_sound);

  const handleLinkClick = () => {
    play();
  };
  return (
    <Navbar expand="lg" className="bg-body-tertiary" >
    <Container>
      <Navbar.Brand href="#"><img src={kid1} alt='pofile' style={{width:"50px"}}/></Navbar.Brand>
      
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
      <NavDropdown style={{ color:"#8A092F" ,fontWeight:"bold"}} title='محمد طارق' >
        <NavDropdown.Item style={{fontFamily:'sans-serif',fontWeight:'bold',textAlign:'center'}}><Link to={'/login'} style={{textDecoration:'none'}}>الصفحه الشخصيه </Link><FaHome style={{marginTop:'-5px'}}/></NavDropdown.Item>
        <NavDropdown.Item onClick={handleLinkClick} style={{fontFamily:'sans-serif',fontWeight:'bold',textAlign:'center'}}><Link to={'/login'} style={{textDecoration:'none'}}>تسجيل الخروج </Link><RiLogoutBoxLine/></NavDropdown.Item>
        </NavDropdown>
        <Nav className="me-auto">
          
        </Nav>
        <Nav.Link style={{ color:"#8A092F" ,fontWeight:"bold"}}>مستوي 1 <MdStar style={{color:'gold'}}/></Nav.Link>
      </Navbar.Collapse>
    </Container>
  </Navbar>
  )
}

export default NavbarComponent