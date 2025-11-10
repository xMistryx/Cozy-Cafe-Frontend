import { NavLink } from "react-router";
import CoffeeCup from "../images/CoffeeCup.png"
import "./Navbar.css"

export default function Navbar() {
    return (
        <>
            <header>
                <div className="cafe-header">
                    <img src={CoffeeCup} alt="A Coffee Cup" className="logo" />
                    <NavLink to="/home" className="navlink">Cozy Café</NavLink>
                </div>
                <nav className="header-navs">
                    <NavLink to="/about" className="navlink">About Us</NavLink>
                    <NavLink to="/menu" className="navlink">Menu</NavLink>
                    <NavLink to="/locations" className="navlink">Locations</NavLink>
                    <NavLink to="/order" className="navlink">Order Online</NavLink>
                    <NavLink to="/contact" className="navlink">Contact Us</NavLink>
                </nav>
            </header>
        </>
    )
}