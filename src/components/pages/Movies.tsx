'use client'
import { FC } from 'react'
import scss from './Movies.module.scss'
import { useAllMovies } from '@/src/hooks/UseMovie'
import MovieCard from '../ui/card'

const Movies: FC = () => {
	const { data: allMovies, isLoading, error } = useAllMovies()
console.log('AllMovies:', allMovies)

	if (isLoading) return <p>Loading...</p>
	if (error) return <p>Error 😬</p>
	return (
		<section className={scss.Movies}>
			<div className='container'>
				<div className={scss.content}>
					{allMovies?.results?.map((movie) => (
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

export default Movies
