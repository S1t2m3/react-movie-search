import { useState } from 'react'
import MovieCard from './Components/MovieCard'
import SearchBar from './Components/SearchBar'
function App() {

  const api="abf494d959067497904b44bc26cf5d5f";
  
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  async function searchMovie(movieName) {
    try{
      setLoading(true);
      setError("");
      const url =
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(movieName)}&api_key=${api}`;
      const response = await fetch(url);
      
      if (!response.ok) 
        throw new Error("Failed to fetch movies");

      const data = await response.json();

      if(data.results.length === 0) 
        throw new Error("No movie found");

      setMovies(data.results);
    }
    catch (err){
    setError(err.message);
    } 
    finally {
    setLoading(false);
    }
  }

  return(
  <> 
  <div className='min-h-screen flex flex-col items-center py-8 bg-gray-600'>
    <SearchBar searchMovie={searchMovie}/>
    {loading && <h2 className='text-2xl font-bold text-white pt-5'>Loading...</h2>}
    {error && <h2 className='text-3xl font-bold text-white pt-5'>{error}</h2>}

    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8'>
    {
      movies.map((movie)=><MovieCard  key={movie.id}
      movie={movie}/>)
    }
    </div>
  </div>
  </>
  )
}
export default App;
