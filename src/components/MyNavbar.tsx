import { Navbar, Container, Nav} from 'react-bootstrap'
import { RiContactsBook3Fill } from "react-icons/ri";
import { TbFileCv } from "react-icons/tb";
import { NavLink } from 'react-router-dom';

const MyNavbar = () => {

  //classe active per i link
const addActiveOrNot = ({ isActive }: { isActive: boolean }): string =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <Navbar collapseOnSelect expand="md" className='myNavbar' data-bs-theme="dark" bg="dark" variant='dark'>
      <Container fluid>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <NavLink to="/" className={addActiveOrNot} end>Home</NavLink>
            <NavLink to="/projects" className={addActiveOrNot}>Projects</NavLink>
            <NavLink to="/about" className={addActiveOrNot}>About</NavLink>
            <NavLink to="/certificates" className={addActiveOrNot}>Certificates</NavLink>
          </Nav>
         <Nav className="ms-auto align-items-center">
            <NavLink to="/contacts" className={addActiveOrNot} aria-label="Contacts">
              <RiContactsBook3Fill className='nav-icon'/>
            </NavLink>
            <NavLink to="/cv" className={addActiveOrNot} aria-label="CV">
              <TbFileCv className='nav-icon'/>
            </NavLink>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default MyNavbar