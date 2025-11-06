'use client'

import { FC, useState } from 'react'
import scss from './Popular.module.scss'
import { usePopularMovies, usePopularTV } from '@/src/hooks/UseMovie'
import MovieCard from '../ui/card'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import { IType } from '@/src/constants/Typer'
import { IoIosArrowDropleftCircle, IoIosArrowDroprightCircle } from 'react-icons/io'

const Popular: FC = () => {
  const [type, setType] = useState<'movie' | 'tv'>('movie')

  const { data: popularMovies, isLoading: loadingMovies, error: errorMovies } = usePopularMovies()
  const { data: popularTV, isLoading: loadingTV, error: errorTV } = usePopularTV()

  if (loadingMovies || loadingTV) return <p>Загрузка...</p>
  if (errorMovies || errorTV) return <p>Ошибка 😬</p>

  const currentList = type === 'movie' ? popularMovies?.results : popularTV?.results

  return (
    <section className={scss.Popular}>
      <div className='container'>
        <div className={scss.header}>
          <h2>🔥 Popular {type === 'movie' ? 'Movies' : 'TV'}</h2>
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

export default Popular
