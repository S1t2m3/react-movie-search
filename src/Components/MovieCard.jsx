function MovieCard({movie}){
    async function openIMDb() {
    const api="abf494d959067497904b44bc26cf5d5f";
    const response = await fetch(
    `https://api.themoviedb.org/3/movie/${movie.id}/external_ids?api_key=${api}`
    );
    const data = await response.json();
    if(data.imdb_id) {
        window.open(
        `https://www.imdb.com/title/${data.imdb_id}/`,
        "_blank"
        );
    }else{
        alert("IMDb page not available.");
    }
    }
    return(
        <>
        <div className="bg-gray-200  max-w-[15rem] rounded-xl overflow-hidden">
            <div className="flex flex-col gap-3 p-1 flex items-center justify-center">
                <img className="w-full h-80 object-cover" src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title}/>
                <h3 className="text-[1.2rem] font-bold cursor-pointer hover:text-blue-600 transition" onClick={openIMDb}>{movie.title}</h3>
                <p className="line-clamp-4">{movie.overview}</p>
            </div>
        </div>
        </>
    )
}
export default MovieCard;