import { useState, useEffect } from "react";

// fetchMovies
// fetchMovieDetails
// fetchTrendingMovies

const useFetch =<T>(fetchFunction: () => Promise<T>, autoFetch = true) => {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState<boolean>(autoFetch);
    const [error, setError] = useState<Error | null>(null);
    
    
    const fetchData = async () => {
        
        try {
            setLoading(true);
            setError(null);

            console.log('🚀 Starting fetch...');
            const result = await fetchFunction();
            // console.log('✅ Fetch successful:', result);
            setData(result);
        } catch (err) {
            // console.error('❌ Fetch error:', err);
            setError(err as Error);
        } finally {
            setLoading(false);
            console.log('🏁 Fetch completed');
        }
    };

    
    const reset = () => {
        setData(null);
        setError(null);
        setLoading(autoFetch);
    };

    useEffect(() => {
        if (autoFetch) {
            fetchData();
        }
    }, []);

    
    return { data, loading, error, refetch: fetchData, reset};
}

export default useFetch;