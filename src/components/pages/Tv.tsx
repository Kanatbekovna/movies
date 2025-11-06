'use client'
import { FC, useState } from 'react'
import MovieCard from '../ui/card'
import { useAllTV } from '@/src/hooks/UseMovie'
import { IType } from '@/src/constants/Typer'
import scss from './Tv.module.scss'

// Сопоставление жанров с TMDB ID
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

const Tv: FC = () => {
  const { data: allTV, isLoading, error } = useAllTV()

  const [genre, setGenre] = useState('')
  const [sort, setSort] = useState('')

  if (isLoading) return <p>Loading...</p>
  if (error) return <p>Error 😬</p>

  // Фильтрация
  const filteredShows = allTV?.results
    ?.filter((show) =>
      genre ? show.genre_ids?.includes(genreMap[genre]) : true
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
        case 'first_air_date.desc':
          return new Date(b.first_air_date).getTime() - new Date(a.first_air_date).getTime()
        case 'first_air_date.asc':
          return new Date(a.first_air_date).getTime() - new Date(b.first_air_date).getTime()
        case 'name.asc':
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

  return (
    <section className={scss.Tv}>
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
            <option value='first_air_date.desc'>Release Date Descending</option>
            <option value='first_air_date.asc'>Release Date Ascending</option>
            <option value='name.asc'>Title (A-Z)</option>
          </select>
        </div>

        <div className={scss.content}>
          {filteredShows?.map((show: IType) => (
            <MovieCard
              key={show.id}
              id={show.id}
              title={show.name}
              poster_path={show.poster_path}
              vote_average={show.vote_average}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Tv
