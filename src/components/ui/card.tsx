import { FC } from 'react'
import scss from './Style.module.scss'
import Image from 'next/image'
import Link from 'next/link'

interface MovieCardProps {
	id: number
	title?: string
	name?: string
	poster_path?: string
	vote_average?: number
	type?: 'movie' | 'tv'
}

const MovieCard: FC<MovieCardProps> = ({
	id,
	title,
	poster_path,
	vote_average = 0,
	type = 'movie',
}) => {
	const displayTitle = title || 'Unknown'
	const displayPoster = poster_path
		? `https://image.tmdb.org/t/p/w300${poster_path}`
		: '/placeholder.png'

	return (
		<div className={scss.card}>
			<div className={scss.posterWrapper}>
				<Link href={`/detail/${type}/${id}`}>
					<Image
						src={displayPoster}
						alt={displayTitle}
						width={200}
						height={300}
						unoptimized
						loading='eager'
						className={scss.poster}
					/>
				</Link>
				<div className={scss.ratingCircle}>{vote_average.toFixed(1)}</div>
			</div>
			<div className={scss.info}>
				<h3>{displayTitle}</h3>
			</div>
		</div>
	)
}

export default MovieCard
