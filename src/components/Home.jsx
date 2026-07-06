import React from "react";
import { FaSearch } from "react-icons/fa";

export const Home = () => {

    return (
        <div className="Homepage">
            <h1>Find Movies</h1>
            <h1 className="second-line">You'll Love</h1>
            <p>Search for movie, TV Shows & more</p>
            <div className="search">
                <FaSearch/>
                <input type="text" name="" id="" placeholder="Enter Movie name here" />
                <button>Search</button>
            </div>
        </div>
    );

}

export default Home;
