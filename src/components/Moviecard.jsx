import React from "react";

export const Moviecard = () => {
    return (
        <div className="outside">

            <div className="card">
                <img src="https://imgs.search.brave.com/Z2TIbIcCFywpTs7FRsSI-0DieKImi3oePVc8OLzcyPA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzIwLzU4/LzIxLzIwNTgyMWZl/NzdjN2ExYWE5YjU4/ZTBkM2ZkOTNmNDdi/LmpwZw" alt="" />
                <h2>Avengers</h2>
                <div className="last">
                    <p>2008</p>
                    <p>Movie</p>
                </div>
            </div>
        </div>
    );
}

export default Moviecard;