'use client'
import { FC } from 'react'
import scss from './Trending.module.scss'
import { useTrendingMovies } from '@/src/hooks/UseMovie'
import MovieCard from '../ui/card'

const Trending: FC = () => {
	const { data: trendingMovies, isLoading, error } = useTrendingMovies()
// 	const { data: trendingTV } = useTrendingTV()
// console.log(trendingTV);

if (isLoading) return <p>Loading...</p>
	if (error) return <p>Error 😬</p>

	return (
		<section className={scss.Trending}>
			<div className='container'>
				<h2>🔥 Trending Movies</h2>
				<div className={scss.content}>
					{trendingMovies?.results?.map((movie) => (
						<MovieCard
							key={movie.id}
							id={movie.id}
							title={movie.title}
							poster_path={movie.poster_path}
							vote_average={movie.vote_average}
						/>
					))}
				</div>

				<h2>📺 Trending TV Shows</h2>
				<div className={scss.content}>
					{/* {trendingTV?.results?.map((tv) => (
						<MovieCard
							key={tv.id}
							id={tv.id}
							title={tv.title}
							poster_path={tv.poster_path}
							vote_average={tv.vote_average}
						/>
					))} */}
				</div>
			</div>
		</section>
	)
}

export default Trending
