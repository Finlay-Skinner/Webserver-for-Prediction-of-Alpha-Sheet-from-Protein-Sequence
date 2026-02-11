import React from "react";
import "../styles/navBar.css";

export default function NavBar() {
    return (
        <header>
            <nav className="navBar">
                <div className="navBar-Left">
                    <ul className="navBarLinks">
                        <li><a href="/">Input</a></li>
                        <li><a href="/graph">Graph</a></li>
                        <li><a href="/about">About</a></li>
                    </ul>
                </div>
                <div className="navBar-Right">
                    <p>Settings</p>
                    <p>Help</p>
                </div>
            </nav>
        </header >
    );
}