'use client'
import { FC, useEffect, useMemo, useState } from 'react'
import scss from './Welcome.module.scss'
import { useAllMovies } from '@/src/hooks/UseMovie'
import { Typewriter } from 'react-simple-typewriter'
import { useRouter } from 'next/navigation'

const Welcome: FC = () => {
	const router = useRouter()
	const [search, setSearch] = useState('')
	const [debouncedSearch, setDebouncedSearch] = useState('')
	const { data: allMovies } = useAllMovies()
	const bannerQuotes = [
		'Welcome to TmdbMovie - Enjoy the Show!',
		'Discover Movie Magic at TmdbMovie',
		'Get Ready for Cinematic Bliss',
	]
	useEffect(() => {
		setDebouncedSearch(search)
	}, [search])

	const handleSearch = () => {
		if (!debouncedSearch) return
		router.push(`/search?query=${debouncedSearch}`)
	}
	const randomMovie = useMemo(() => {
		if (!allMovies?.results?.length) return null
		const randomIndex = Math.floor(Math.random() * allMovies.results.length)
		return allMovies.results[randomIndex]
	}, [allMovies])

	const backgroundImage = randomMovie?.backdrop_path
		? `https://media.themoviedb.org/t/p/w1920_and_h800_multi_faces/${randomMovie.backdrop_path}`
		: '/placeholder.png'

	return (
		<section
			className={scss.Welcome}
			style={{
				backgroundImage: `url(${backgroundImage})`,
				backgroundColor: 'rgba(33, 33, 37, 0.07)',
				backgroundSize: 'cover',
				backgroundPosition: 'center',
				backgroundRepeat: 'no-repeat',
				minHeight: '87vh',
			}}
		>
			<div className={scss.overlay}></div>
			<div className={scss.poster}>
				<div className='container'>
					<div className={scss.content}>
						<Typewriter
							words={bannerQuotes}
							loop={0}
							typeSpeed={70}
							deleteSpeed={50}
						/>
					</div>
					<div className={scss.data}>
						<h3>
							Millions of movies, TV shows and people to discover. Explore now.
						</h3>
						<div className={scss.searchBox}>
							<input
								type='text'
								placeholder='Search for a movie or tv show...'
								value={search}
								onChange={(e) => setSearch(e.target.value)}
								onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
							/>
							<button onClick={handleSearch}>Search</button>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Welcome
