import { useQuery } from '@tanstack/react-query'
import {
	getAllMovies,
	getAllTV,
	getMovieActors,
	getMovieById,
	getPopularMovies,
	getPopularTV,
	getSimilarMovies,
	getTopRatedMovies,
	getTopRatedTV,
	getTrendingMovies,
	searchMovies,
} from '../constants/api'

const queryKeys = {
	allMovies: ['allMovies'],
	allTV: ['allTV'],
	popularMovies: ['popularMovies'],
	topRatedMovies: ['topRatedMovies'],
	trendingMovies: (time: 'day' | 'week') => ['trendingMovies', time],
	searchMovies: (query: string) => ['searchMovies', query],
	movieById: (id: number) => ['movieById', id],
	actors: (id: number) => ['actors', id],
	popularTV: ['popularTV'],
	topRatedTV: ['topRatedTV'],
	similar: ['similar'],
}
export const useSimilarMovie = (id: number) =>
	useQuery({
		enabled: !!id,
		queryKey: [queryKeys.similar, id],
		queryFn: () => getSimilarMovies(id),
	})

// Movies
export const useAllMovies = () =>
	useQuery({
		queryKey: queryKeys.allMovies,
		queryFn: getAllMovies,
	})

export const usePopularMovies = () =>
	useQuery({
		queryKey: queryKeys.popularMovies,
		queryFn: getPopularMovies,
	})

export const useTopRatedMovies = () =>
	useQuery({
		queryKey: queryKeys.topRatedMovies,
		queryFn: getTopRatedMovies,
	})

export const useTrendingMovies = (time: 'day' | 'week' = 'day') =>
	useQuery({
		queryKey: queryKeys.trendingMovies(time),
		queryFn: () => getTrendingMovies(time),
	})

export const useSearchMovies = (query: string) =>
	useQuery({
		enabled: !!query,
		queryKey: queryKeys.searchMovies(query),
		queryFn: () => searchMovies(query),
	})

export const useMovieById = (id: number) =>
	useQuery({
		enabled: !!id,
		queryKey: queryKeys.movieById(id),
		queryFn: () => getMovieById(id),
	})

export const useActors = (id: number) =>
	useQuery({
		enabled: !!id,
		queryKey: queryKeys.actors(id),
		queryFn: () => getMovieActors(id),
	})

// TV
export const useAllTV = () =>
	useQuery({
		queryKey: queryKeys.allTV,
		queryFn: getAllTV,
	})

export const usePopularTV = () =>
	useQuery({
		queryKey: queryKeys.popularTV,
		queryFn: getPopularTV,
	})

export const useTopRatedTV = () =>
	useQuery({
		queryKey: queryKeys.topRatedTV,
		queryFn: getTopRatedTV,
	})
