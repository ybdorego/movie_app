export const TMDB_CONFIG = {
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    BASE_URL: 'https://api.themoviedb.org/3',
    Headers: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
    }
};

export const fetchMovies = async ({query} : {query: string}) => {
    const endpoint = query 
    ?`${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`: 
    `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

    console.log('🎬 Fetching movies from:', endpoint);
    console.log('🔑 Using API Key:', TMDB_CONFIG.API_KEY ? 'Présente' : 'Manquante');

    try {
        const response = await fetch(endpoint, {
            method: 'GET',
            headers: TMDB_CONFIG.Headers
        });  

        console.log('📡 Response status:', response.status);

        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status} - ${response.statusText}`);
        }

        const data = await response.json();
        console.log('✅ Films reçus:', data.results.length ? data.results.length : 0);
        
        return data;
    } catch (error) {
        console.error('Error fetching movies:', error);
        throw error;
    }

};       
