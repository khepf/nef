import React from 'react';
import {
  Collapse,
  Navbar,
  NavbarToggler,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
} from 'reactstrap';
import { Link, NavLink as RouterNavLink } from 'react-router-dom';
import logo from '../img/neflogo-header.png';

const links = [
  { to: '/', label: 'Home', exact: true },
  { to: '/about', label: 'About' },
  { to: '/benefit', label: 'Benefit' },
  { to: '/golf', label: 'Golf Outing' },
  { to: '/contact', label: 'Contact' },
];

export default class SiteNavbar extends React.Component {
  state = { isOpen: false };

  toggle = () => {
    this.setState((prev) => ({ isOpen: !prev.isOpen }));
  };

  render() {
    const { isOpen } = this.state;
    return (
      <header className="SiteHeader">
        <Navbar light expand="md">
          <NavbarBrand tag={Link} to="/" className="SiteHeader-brand">
            <img src={logo} alt="" className="SiteHeader-logo" />
            <span>Nick Erdy Foundation</span>
          </NavbarBrand>
          <div className="SiteHeader-actions order-md-last">
            <Link to="/donate" className="btn btn-primary SiteHeader-donate">
              Donate
            </Link>
            <NavbarToggler
              onClick={this.toggle}
              aria-controls="site-nav"
              aria-expanded={isOpen}
            />
          </div>
          <Collapse isOpen={isOpen} navbar id="site-nav">
            <Nav className="ml-auto" navbar>
              {links.map(({ to, label, exact }) => (
                <NavItem key={to}>
                  <NavLink tag={RouterNavLink} to={to} exact={exact}>
                    {label}
                  </NavLink>
                </NavItem>
              ))}
            </Nav>
          </Collapse>
        </Navbar>
      </header>
    );
  }
}
