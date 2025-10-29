'use client'

import { FC, useState } from 'react'
import scss from './Header.module.scss'
import Link from 'next/link'

const Header: FC = () => {
	const [search, setSearch] = useState('')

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
							/>
						</div>

						<button className={scss.login}>Sign In</button>
					</div>
				</div>
			</div>
		</header>
	)
}

export default Header
