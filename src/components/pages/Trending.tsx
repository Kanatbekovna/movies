'use client'
import { FC, useState } from 'react'
import scss from './Trending.module.scss'
import { useTrendingMovies } from '@/src/hooks/UseMovie'
import MovieCard from '../ui/card'
import { Swiper, SwiperSlide } from 'swiper/react'
import {
	IoIosArrowDropleftCircle,
	IoIosArrowDroprightCircle,
} from 'react-icons/io'
import { Navigation } from 'swiper/modules'
import { IType } from '@/src/constants/Typer'

const Trending: FC = () => {
	const [time, setTime] = useState<'day' | 'week'>('day')

	const { data: trendingMovies, isLoading, error } = useTrendingMovies(time)

	if (isLoading) return <p>Loading...</p>
	if (error) return <p>Error 😬</p>

	return (
		<section className={scss.Trending}>
			<div className='container'>
				<div className={scss.header}>
					<h2>
						🔥 Trending Movies (
						{time === 'day' ? 'Today' : 'This Week'})
					</h2>

					<div className={scss.timeSwitcher}>
						<div className={scss.day}>
							<button 
							className={time === 'day' ? scss.active : ''}
							onClick={() => setTime('day')}
						>
							Day
						</button>
						</div>
						<div className={scss.week}>
							<button
							className={time === 'week' ? scss.active : ''}
							onClick={() => setTime('week')}
						>
							Week
						</button>
						</div>
					</div>
				</div>

				<div className={scss.content}>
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
						{trendingMovies?.results?.map((movie: IType) => (
							<SwiperSlide key={movie.id}>
								<MovieCard {...movie} />
							</SwiperSlide>
						))}
					</Swiper>
				</div>
			</div>
		</section>
	)
}

export default Trending
