import React, { useState } from 'react'
import Moviecard from './Moviecard'

export const Moviegrid = () => {
    //  const movies = [];

    return (
        <div className='movie-grid'>

            {/* {movies.map((movie) =>
                <Moviecard />
            )} */}
            <Moviecard />
            <Moviecard />
            <Moviecard />
            <Moviecard />
            <Moviecard />
            <Moviecard />
            <Moviecard />
            <Moviecard />
        </div>
    )
}

export default Moviegrid