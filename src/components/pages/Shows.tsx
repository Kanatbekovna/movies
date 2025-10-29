'use client'
import { FC } from 'react'
import scss from './Shows.module.scss'
import MovieCard from '../ui/card'
import { useAllTV } from '@/src/hooks/UseMovie'

const Shows: FC = () => {
	const { data: allTV, isLoading, error } = useAllTV()
	if (isLoading) return <p>Loading...</p>
	if (error) return <p>Error 😬</p>
	return (
		<section className={scss.Shows}>
			<div className='container'>
				<div className={scss.content}>
					{allTV?.results?.map((movie) => (
						<MovieCard
							key={movie.id}
							id={movie.id}
							title={movie.name}
							poster_path={movie.poster_path}
							vote_average={movie.vote_average}
						/>
					))}
				</div>
			</div>
		</section>
	)
}

export default Shows
