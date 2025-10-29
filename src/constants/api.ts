const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'

export const api = {
	allMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}`,
	popularMovies: `${BASE_URL}/movie/popular?api_key=${API_KEY}`,
	topRatedMovies: `${BASE_URL}/movie/top_rated?api_key=${API_KEY}`,
	searchMovies: (query: string) =>
		`${BASE_URL}/search/movie?query=${query}&api_key=${API_KEY}`,
	movieById: (id: number) => `${BASE_URL}/movie/${id}?api_key=${API_KEY}`,
	movieActors: (id: number) =>
		`${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}`,
	trendingMovies: (time: 'day' | 'week' = 'day') =>
		`${BASE_URL}/trending/movie/${time}?api_key=${API_KEY}`,

	allTV: `${BASE_URL}/discover/tv?api_key=${API_KEY}`,
	popularTV: `${BASE_URL}/tv/popular?api_key=${API_KEY}`,
	topRatedTV: `${BASE_URL}/tv/top_rated?api_key=${API_KEY}`,
	trendingTV: (time: 'day' | 'week' = 'day') =>
		`${BASE_URL}/trending/tv/${time}?api_key=${API_KEY}`,
}


export async function getAllMovies() {
	const res = await fetch(api.allMovies)
	if (!res.ok) throw new Error('Failed to fetch all movies')
	return res.json()
}

export async function getPopularMovies() {
	const res = await fetch(api.popularMovies)
	if (!res.ok) throw new Error('Failed to fetch popular movies')
	return res.json()
}

export async function getTopRatedMovies() {
	const res = await fetch(api.topRatedMovies)
	if (!res.ok) throw new Error('Failed to fetch top rated movies')
	return res.json()
}

export async function searchMovies(query: string) {
	const res = await fetch(api.searchMovies(query))
	if (!res.ok) throw new Error('Failed to search movies')
	return res.json()
}

export async function getMovieById(id: number) {
	const res = await fetch(api.movieById(id))
	if (!res.ok) throw new Error('Failed to fetch movie by ID')
	return res.json()
}

export async function getMovieActors(id: number) {
	const res = await fetch(api.movieActors(id))
	if (!res.ok) throw new Error('Failed to fetch movie actors')
	return res.json()
}

export async function getTrendingMovies(time: 'day' | 'week' = 'day') {
	const res = await fetch(api.trendingMovies(time))
	if (!res.ok) throw new Error('Failed to fetch trending movies')
	return res.json()
}

export async function getAllTV() {
	const res = await fetch(api.allTV)
	if (!res.ok) throw new Error('Failed to fetch all TV shows')
	return res.json()
}

export async function getPopularTV() {
	const res = await fetch(api.popularTV)
	if (!res.ok) throw new Error('Failed to fetch popular TV shows')
	return res.json()
}

export async function getTopRatedTV() {
	const res = await fetch(api.topRatedTV)
	if (!res.ok) throw new Error('Failed to fetch top rated TV shows')
	return res.json()
}

export async function getTrendingTV(time: 'day' | 'week' = 'day') {
	const res = await fetch(api.trendingTV(time))
	if (!res.ok) throw new Error('Failed to fetch trending TV shows')
	return res.json()
}
