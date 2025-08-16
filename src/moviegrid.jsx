import React from 'react'
import MovieCard from './components/moviecard'

function Moviegrid({movies}) {
   
  return (
      <>
          <div className='movie-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2'>
              {movies?.map((movie)=>( <MovieCard key={movie.imdbID}  Title={movie.Title} description={movie.Year} imageURL={movie.Poster}/>))}
             
              
      </div>
      </>
  )
}

export default Moviegrid