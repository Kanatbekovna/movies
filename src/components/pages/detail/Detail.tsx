'use client'
import { FC } from 'react'
import scss from './Detail.module.scss'
import { useActors, useMovieById, useSimilarMovie } from '@/src/hooks/UseMovie'
import { useParams } from 'next/navigation'
import Actors from '../../ui/actors'
import Image from 'next/image'
import Trailer from '../../ui/trailer'
import MovieCard from '../../ui/card'
import { IType } from '@/src/constants/Typer'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import { IoIosArrowDropleftCircle, IoIosArrowDroprightCircle } from 'react-icons/io'

const Detail: FC = () => {
	const params = useParams()
	const id = Number(params?.id)
	const { data: movie, isLoading, error } = useMovieById(id)
	const { data: actors } = useActors(id)
	const { data: similar } = useSimilarMovie(id)
	console.log(similar)

	if (!id) return <p>Invalid movie ID</p>
	if (isLoading) return <p>Loading...</p>
	if (error) return <p>error 😬</p>
	if (!movie) return <p>not found</p>

	const backgroundImage = movie?.backdrop_path
		? `https://image.tmdb.org/t/p/w300${movie.backdrop_path}`
		: '/placeholder.png'
	return (
		<section className={scss.Detail}>
			<div className={scss.overlay}></div>
			<div
				className={scss.content}
				style={{
					backgroundImage: `url(${backgroundImage})`,
					backgroundSize: '100% 100%',
					backgroundPosition: 'center',
					backgroundRepeat: 'no-repeat',
					minHeight: '90vh',
					minWidth: '100%',
				}}
			>
				
				<div className={scss.poster}>
					<Image
						src={`https://image.tmdb.org/t/p/w300${movie?.poster_path}`}
						alt={movie.title}
						width={200}
						height={300}
						unoptimized
						style={{ objectFit: 'cover' }}
					/>
				</div>
				<div className={scss.data}>
					<h1>
						{movie.title} ({new Date(movie.release_date).getFullYear()})
					</h1>
					<div className={scss.genres}>
						{movie.genres.map((genre: { id: number; name: string }) => (
							<button key={genre.id}>{genre.name}</button>
						))}
					</div>
					<h6>{movie.tagline}</h6>
					<p>{movie.overview}</p>
					<p>Rating: {movie.vote_average}</p>
					<div className={scss.status}>
						<h3>Status: {movie.status}</h3>
						<h3> Release Date: {movie.release_date} </h3>
						<h3>Runtime: {movie.runtime}min</h3>
					</div>
				</div>
			</div>
			<div className={scss.actors}>
				<Actors actors={actors?.cast} />
			</div>
			<div className={scss.trailer}>
				<Trailer movieId={id} />
			</div>

			<div className={scss.similar}>
				<button className={`btn-prev ${scss['btn-prev']}`}>
						<IoIosArrowDropleftCircle />
					</button>
					<button className={`btn-next ${scss['btn-next']}`}>
						<IoIosArrowDroprightCircle />
					</button>

				<Swiper
					modules={[Navigation]}
					navigation={{
						nextEl: '.btn-next',
						prevEl: '.btn-prev',
					}}
					spaceBetween={50}
					slidesPerView={5}
				>
					{similar?.results?.map((movie: IType) => (
						<SwiperSlide key={movie.id}>
							<MovieCard key={movie.id} {...movie} />
						</SwiperSlide>
					))}
				</Swiper>
			</div>
		</section>
	)
}

export default Detail
