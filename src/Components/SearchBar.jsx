import { useState } from 'react'
function SearchBar({searchMovie}){
    const [movieName, setMovieName] = useState("");

    function handleSearch() {
    if (!movieName.trim()) return;
    searchMovie(movieName);
  }

  return (
    <>
    <div className='flex gap-2'>
      <input className="text-white w-full max-w-md px-3 py-2 text-[2rem] border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={movieName}
        onChange={(e)=>setMovieName(e.target.value)}
        onKeyDown={(e)=>{
        if (e.key==="Enter") {
          handleSearch();
        }
      }}
        
      />
      <button onClick={handleSearch} className='bg-green-300 px-3 py-3 text-[1.5rem] rounded-xl'>
        Search
      </button>
      </div>
    </>
  );
}
export default SearchBar;