import axios from 'axios'

export const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY
export const BASE_URL = 'https://api.themoviedb.org/3'

export const api = {
	allMovies: `/discover/movie`,
	popularMovies: `/movie/popular`,
	topRatedMovies: `/movie/top_rated`,
	searchMovies: (query: string) => `/search/movie?query=${query}`,
	movieById: (id: number) => `/movie/${id}`,
	movieActors: (id: number) => `/movie/${id}/credits`,
	trendingMovies: (time: 'day' | 'week' = 'day') => `/trending/movie/${time}`,

	allTV: `/discover/tv`,
	popularTV: `/tv/popular`,
	topRatedTV: `/tv/top_rated`,
	trendingTV: (time: 'day' | 'week' = 'day') => `/trending/tv/${time}`,

	// similarTv: (id: number) => `/tv/${id}/similar`,
	similarMv: (id: number) => `/movie/${id}/similar`,
}

const instance = axios.create({
	baseURL: BASE_URL,
	params: {
		api_key: API_KEY,
	},
})

// Movies
export const getAllMovies = async () => (await instance.get(api.allMovies)).data
export const getPopularMovies = async () =>
	(await instance.get(api.popularMovies)).data
export const getTopRatedMovies = async () =>
	(await instance.get(api.topRatedMovies)).data
export const searchMovies = async (query: string) =>
	(await instance.get(api.searchMovies(query))).data
export const getMovieById = async (id: number) =>
	(await instance.get(api.movieById(id))).data
export const getMovieActors = async (id: number) =>
	(await instance.get(api.movieActors(id))).data
export const getTrendingMovies = async (time: 'day' | 'week' = 'day') =>
	(await instance.get(api.trendingMovies(time))).data
export const getSimilarMovies = async (id: number) =>
	(await instance.get(api.similarMv(id))).data

// TV
export const getAllTV = async () => (await instance.get(api.allTV)).data
export const getPopularTV = async () => (await instance.get(api.popularTV)).data
export const getTopRatedTV = async () =>
	(await instance.get(api.topRatedTV)).data
export const getTrendingTV = async (time: 'day' | 'week' = 'day') =>
	(await instance.get(api.trendingTV(time))).data
// export const getSimilarTV = async (id: number) =>
// 	(await instance.get(api.similarTv(id))).data
