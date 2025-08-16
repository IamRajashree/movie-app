

import { useState, useEffect } from 'react'
import './App.css'
import MovieCard from './components/moviecard'
import SearchBar from './components/searchbar'
import axios from 'axios'
import Moviegrid from './moviegrid'

function App() {

  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState([]);
  console.log('Current API Key:', import.meta.env.VITE_OMDB_API_KEY);
 const BASE_URL = 'http://www.omdbapi.com';
  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
  

 const fetchMovies = async () => {
  try {
    const endpoint = `${BASE_URL}?apikey=${API_KEY}&s=${searchTerm}`;
    const response = await axios.get(endpoint);
    
    if (response.data.Response === "False") {
      console.error("API Error:", response.data.Error);
      setMovies([]);

      return;
    }
    
    setMovies(response.data.Search || []);
  } catch (error) {
    console.error("Request failed:", error);
    setMovies([]);
  }
  }
  useEffect(() => {
  console.log("Movies data:", movies);
}, [movies]);
  return (
    <>
    <header className="relative h-[50vh] md:h-[70vh] w-full">
  {/* Background image */}
  <div className="absolute inset-0 bg-[url('/movie-background-collage.jpg')] bg-cover bg-center"></div>
  
  {/* Text & Search */}
  <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
    <h1 className="font-bold text-white mb-4 text-lg sm:text-xl md:text-2xl">
      Find all the movies you want to watch here.
    </h1>
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} onSearch={fetchMovies} />
  </div>
</header>

      <Moviegrid movies={movies}/>
     
    </>
  )
}

export default App
