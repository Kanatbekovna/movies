'use client'

import { FC } from 'react'
import scss from './Popular.module.scss'
import { usePopularMovies } from '@/src/hooks/UseMovie'
import MovieCard from '../ui/card'

const Popular: FC = () => {
	const { data: popularMovies, isLoading, error } = usePopularMovies()

	if (isLoading) return <p>Загрузка...</p>
	if (error) return <p>Ошибка 😬</p>

	return (
		<section className={scss.Popular}>
			<div className='container'>
				<h2>🔥 popularMovies </h2>
				<div className={scss.content}>
					{popularMovies?.results?.map((movie) => (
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

export default Popular
