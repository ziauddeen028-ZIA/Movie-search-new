import React, { useState } from "react";
import "../App.css";
import { FaBars, FaTimes } from "react-icons/fa";

export const Navbar = () => {

    const [menuopen, setMenuOpen] = useState(false);

    return (
        <div>
            <nav>
                <div className="left">
                    <h3>🎬MovieSearch</h3>
                </div>
                <div className="right">
                    <h3>🏠HOME</h3>  <h3>💗Favourite</h3>
                </div>
                {menuopen ? <h3 className="hamburger" onClick={() => { setMenuOpen(false) }}><FaTimes /></h3>
                    :
                    <h3 className="hamburger" onClick={() => { setMenuOpen(true) }}><FaBars /></h3>}

            </nav>
        </div>
    );
}

export default Navbar;