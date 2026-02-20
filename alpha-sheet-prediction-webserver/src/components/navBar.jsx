import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/navBar.css";
import homeLogo from "../assets/home.png";
import aboutLogo from "../assets/info.png";

export default function NavBar() {
    return (
        <header>
            <nav className="navBar">
                <div className="navBar-Left">
                    <ul>
                        <li><NavLink to="/" end><img src={homeLogo} className="icon" alt="Home" />Input</NavLink></li>
                        <li><NavLink to="/about"><img src={aboutLogo} className="icon" alt="About" />About</NavLink></li>
                        <li><NavLink to="/graph">Graph</NavLink></li>
                    </ul>
                </div>
                <div className="navBar-Right">
                    <ul>
                        <li>Settings</li>
                        <li>Help</li>
                    </ul>
                </div>
            </nav>
        </header >
    );
}