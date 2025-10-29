'use client'

import { FC } from 'react'
import scss from './TopReted.module.scss'
import { useTopRatedMovies } from '@/src/hooks/UseMovie'
import MovieCard from '../ui/card'

const TopReted: FC = () => {
	const { data: topRatedMovies, isLoading, error } = useTopRatedMovies()

	if (isLoading) return <p>Loading...</p>
	if (error) return <p>Error 😬</p>

	return (
		<section className={scss.TopReted}>
			<div className='container'>
				<h2>🏆 Top Rated Films</h2>
				<div className={scss.content}>
					{topRatedMovies?.results?.map((movie) => (
						    <MovieCard
              key={movie.id}
              id={movie.id}
              title={movie.title}
              poster_path={movie.poster_path}
              vote_average={movie.vote_average}
            />
					))}
				</div>
			</div>
		</section>
	)
}

export default TopReted
