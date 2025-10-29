import { useQuery } from '@tanstack/react-query'
import {
	getAllMovies,
	getAllTV,
	getMovieById,
	getPopularMovies,
	getPopularTV,
	getTopRatedMovies,
	getTopRatedTV,
	getTrendingMovies,
	searchMovies,
} from '../constants/api'
export const useAllMovies = () =>
	useQuery({
		queryKey: ['allMovies'],
		queryFn: getAllMovies,
	})

export const useAllTV = () =>
	useQuery({
		queryKey: ['allTV'],
		queryFn: getAllTV,
	})
export const usePopularMovies = () => {
	return useQuery({
		queryKey: ['popularMovies'],
		queryFn: getPopularMovies,
	})
}

export const useTopRatedMovies = () => {
	return useQuery({
		queryKey: ['topRatedMovies'],
		queryFn: getTopRatedMovies,
	})
}

export const useTrendingMovies = (time: 'day' | 'week' = 'day') => {
	return useQuery({
		queryKey: ['trendingMovies', time],
		queryFn: () => getTrendingMovies(time),
	})
}

export const useSearchMovies = (query: string) => {
	return useQuery({
		enabled: !!query,
		queryKey: ['searchMovies', query],
		queryFn: () => searchMovies(query),
	})
}

export const useMovieById = (id: number) => {
	return useQuery({
		queryKey: ['movieById', id],
		queryFn: () => getMovieById(id),
	})
}

export const useTopRatedTV = () => {
	return useQuery({
		queryKey: ['topRatedTV'],
		queryFn: getTopRatedTV,
	})
}
export const usePopularTv = () => {
	return useQuery({
		queryKey: ['popularTV'],
		queryFn: getPopularTV,
	})
}
