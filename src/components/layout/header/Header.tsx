'use client'
import { FC, useState, useEffect } from 'react'
import scss from './Header.module.scss'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const Header: FC = () => {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  useEffect(() => {
    setDebouncedSearch(search)
  }, [search])

  const handleSearch = () => {
    if (!debouncedSearch) return
    router.push(`/search?query=${debouncedSearch}`)
  }

  return (
    <header className={scss.Header}>
      <div className='container'>
        <div className={scss.inner}>
          <div className={scss.logo}>
            <Link href={'/'}>
              <h1>
                Stream<span>Zone</span>
              </h1>
            </Link>
          </div>

          <nav className={scss.nav}>
            <Link href='/movie'>Movies</Link>
            <Link href='/tv'>TV Shows</Link>
          </nav>

          <div className={scss.actions}>
            <div className={scss.searchBox}>
              <input
                type='text'
                placeholder='Search...'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>

            <button className={scss.login} onClick={handleSearch}>
              Search
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
