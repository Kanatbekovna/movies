'use client'
import { FC, useState } from 'react'
import scss from './Movies.module.scss'
import { useAllMovies } from '@/src/hooks/UseMovie'
import MovieCard from '../ui/card'
import { IType } from '@/src/constants/Typer'

const genreMap: Record<string, number> = {
	action: 28,
	adventure: 12,
	animation: 16,
	comedy: 35,
	crime: 80,
	documentary: 99,
	drama: 18,
	family: 10751,
	fantasy: 14,
}

const Movies: FC = () => {
	const { data: allMovies, isLoading, error } = useAllMovies()
	const [genre, setGenre] = useState('')
	const [sort, setSort] = useState('')

	if (isLoading) return <p>Loading...</p>
	if (error) return <p>Error 😬</p>

	const filteredMovies = allMovies?.results
		?.filter((movie) =>
			genre ? movie.genre_ids?.includes(genreMap[genre]) : true
		)
		?.sort((a, b) => {
			switch (sort) {
				case 'popularity.desc':
					return b.popularity - a.popularity
				case 'popularity.asc':
					return a.popularity - b.popularity
				case 'vote_average.desc':
					return b.vote_average - a.vote_average
				case 'vote_average.asc':
					return a.vote_average - b.vote_average
				case 'release_date.desc':
					return (
						new Date(b.release_date).getTime() -
						new Date(a.release_date).getTime()
					)
				case 'release_date.asc':
					return (
						new Date(a.release_date).getTime() -
						new Date(b.release_date).getTime()
					)
				case 'title.asc':
					return a.title.localeCompare(b.title)
				default:
					return 0
			}
		})

	return (
		<section className={scss.Movies}>
			<div className={scss.container}>
				<div className={scss.filter}>
					<select value={genre} onChange={(e) => setGenre(e.target.value)}>
						<option value=''>Select genres</option>
						<option value='action'>Action</option>
						<option value='adventure'>Adventure</option>
						<option value='animation'>Animation</option>
						<option value='comedy'>Comedy</option>
						<option value='crime'>Crime</option>
						<option value='documentary'>Documentary</option>
						<option value='drama'>Drama</option>
						<option value='family'>Family</option>
						<option value='fantasy'>Fantasy</option>
					</select>

					<select value={sort} onChange={(e) => setSort(e.target.value)}>
						<option value=''>Sort By</option>
						<option value='popularity.desc'>Popularity Descending</option>
						<option value='popularity.asc'>Popularity Ascending</option>
						<option value='vote_average.desc'>Rating Descending</option>
						<option value='vote_average.asc'>Rating Ascending</option>
						<option value='release_date.desc'>Release Date Descending</option>
						<option value='release_date.asc'>Release Date Ascending</option>
						<option value='title.asc'>Title (A-Z)</option>
					</select>
				</div>

				<div className={scss.content}>
					{filteredMovies?.map((movie: IType) => (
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
