import { Image } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import cg from "../assets/cg2.svg";
import cca from "../assets/gcca.svg";

const HeaderBar = () => {
  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary shadow pt-0 pb-0 ps-5">
        <Navbar.Brand>
          <Image src={cg} alt="Logo" width={180} />
        </Navbar.Brand> 
        <Navbar.Brand>
          <Image src={cca} alt="Logo" width={90} />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-5 me-auto">
            <h4>MuleX</h4>
          </Nav>
        </Navbar.Collapse>
      </Navbar>
    </>
  );
};

export default HeaderBar;