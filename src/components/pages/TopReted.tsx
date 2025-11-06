'use client'

import { FC, useState } from 'react'
import scss from './TopReted.module.scss'
import { useTopRatedMovies, useTopRatedTV } from '@/src/hooks/UseMovie'
import MovieCard from '../ui/card'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import {
	IoIosArrowDropleftCircle,
	IoIosArrowDroprightCircle,
} from 'react-icons/io'
import { IType } from '@/src/constants/Typer'

const TopRated: FC = () => {
	const [type, setType] = useState<'movie' | 'tv'>('movie')

	const {
		data: movies,
		isLoading: loadingMovies,
		error: errorMovies,
	} = useTopRatedMovies()
	const { data: tv, isLoading: loadingTV, error: errorTV } = useTopRatedTV()

	if (loadingMovies || loadingTV) return <p>Загрузка...</p>
	if (errorMovies || errorTV) return <p>Ошибка 😬</p>

	const currentList = type === 'movie' ? movies?.results : tv?.results

	return (
		<section className={scss.TopRated}>
			<div className='container'>
				<div className={scss.header}>
					<h2>🏆 Top Rated {type === 'movie' ? 'Movies' : 'TV'}</h2>
					<div className={scss.typeSwitcher}>
						<button
							className={type === 'movie' ? scss.active : ''}
							onClick={() => setType('movie')}
						>
							Movies
						</button>
						<button
							className={type === 'tv' ? scss.active : ''}
							onClick={() => setType('tv')}
						>
							TV
						</button>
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
						spaceBetween={30}
						slidesPerView={5}
					>
						{currentList?.map((item: IType) => (
							<SwiperSlide key={item.id}>
								<MovieCard
									id={item.id}
									title={item.title || item.name}
									poster_path={item.poster_path}
									vote_average={item.vote_average}
								/>
							</SwiperSlide>
						))}
					</Swiper>
				</div>
			</div>
		</section>
	)
}

export default TopRated
