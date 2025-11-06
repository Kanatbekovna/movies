'use client'
import Image from 'next/image'
import s from './actors.module.scss'
import { FC } from 'react'

interface IActor {
	id: number
	name: string
	profile_path?: string | null
	character?: string
}

interface ActorsProps {
	actors?: IActor[]
}

const Actors: FC<ActorsProps> = ({ actors }) => {
	if (!actors || actors.length === 0)
		return <p>api actors is empty 😢</p>

	return (
		<div className={s.actors}>
			{actors.map(actor => (
				<div key={actor.id} className={s.actor}>
					<Image
						src={
							actor.profile_path
								? `https://image.tmdb.org/t/p/w300${actor.profile_path}`
								: 'https://www.transparentpng.com/download/user/gray-user-profile-icon-png-fP8Q1P.png'
						}
						alt={actor.name}
						width={150}
						height={225}
						className={s.poster}
						unoptimized
					/>
					<h3>{actor.name}</h3>
					<p>{actor.character}</p>
				</div>
			))}
		</div>
	)
}

export default Actors
