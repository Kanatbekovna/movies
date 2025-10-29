'use client'
import { FC } from 'react'
import scss from './Detail.module.scss'
import { useMovieById } from '@/src/hooks/UseMovie'
import { useParams } from 'next/navigation'

const Detail: FC = () => {
	const params = useParams() 
	const id = Number(params.id) 
	const { data: movie, isLoading, error } = useMovieById(id)

	if (isLoading) return <p>Loading...</p>
	if (error) return <p>Error 😬</p>
	if (!movie) return <p>Movie not found</p>

	console.log(movie)

	return (
		<section className={scss.Detail}>
			<div className='container'>
				<div className={scss.content}>
					<h1>{movie.title}</h1>
					<p>{movie.overview}</p>
					<p>Rating: {movie.vote_average}</p>
				</div>
			</div>
		</section>
	)
}

export default Detail
