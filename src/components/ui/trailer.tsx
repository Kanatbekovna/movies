'use client'
import { FC, useEffect, useState } from 'react'
import axios from 'axios'
import { API_KEY } from '@/src/constants/api'
import scss from './Style.module.scss'
interface TrailerProps {
	movieId: number
	type?: 'movie' | 'tv'
}

const Trailer: FC<TrailerProps> = ({ movieId, type = 'movie' }) => {
	const [trailerKeys, setTrailerKeys] = useState<string[]>([])

	useEffect(() => {
		const fetchTrailers = async () => {
			const res = await axios.get(
				`https://api.themoviedb.org/3/${type}/${movieId}/videos?api_key=${API_KEY}`
			)
			const videos = res.data.results
			const trailers = videos
				.filter((v: any) => v.type === 'Trailer' && v.site === 'YouTube')
				.map((v: any) => v.key)
			setTrailerKeys(trailers)
		}

		fetchTrailers()
	}, [movieId, type])

	if (trailerKeys.length === 0) return <p>No trailers found</p>

	return (
		<div className={scss.trailer}>
			{trailerKeys.map((key) => (
				<iframe
					key={key}
					width='360'
					height='200'
					src={`https://www.youtube.com/embed/${key}`}
					title='Trailer'
					allowFullScreen
					style={{ marginBottom: '20px', borderRadius: '10px', border: 'none' }}
				></iframe>
			))}
		</div>
	)
}

export default Trailer
