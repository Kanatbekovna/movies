'use client'
import { FC } from 'react'
import { useSearchMovies } from '@/src/hooks/UseMovie'
import { useSearchParams } from 'next/navigation'
import MovieCard from '@/src/components/ui/card'
import scss from './Search.module.scss'
const SearchPage: FC = () => {
  const searchParams = useSearchParams()
  const query = searchParams.get('query') || ''
  const { data, isLoading, error } = useSearchMovies(query)

  if (isLoading) return <p>Loading...</p>
  if (error) return <p>Error 😬</p>

  return (
    <div className={scss.search}>
      <div className={scss.container}>
        {data?.results?.map(movie => (
          <MovieCard
            key={movie.id}
            id={movie.id}
            title={movie.title || movie.name}
            poster_path={movie.poster_path}
            vote_average={movie.vote_average}
          />
        ))}
      </div>
    </div>
  )
}

export default SearchPage
