'use client'
import { FC } from 'react'
import scss from './Footer.module.scss'
import { FaGithub, FaInstagram, FaVk, FaDiscord, FaLinkedin } from 'react-icons/fa'

const Footer: FC = () => {
	return (
		<footer className={scss.Footer}>
			<div className="container">
				<div className={scss.top}>
					<ul className={scss.links}>
						<li>Terms Of Use</li>
						<li>Privacy Policy</li>
						<li>About</li>
						<li>Blog</li>
						<li>FAQ</li>
					</ul>
				</div>

				<p className={scss.description}>
					<b>EcoMovie</b> — a unique website providing fascinating information about movies
					and TV shows. Discover all the necessary details about your favorite films,
					actors, directors, ratings, and much more. EcoMovie boasts a stylish and intuitive
					interface that makes your search for cinematic masterpieces as convenient and
					enjoyable as possible.
				</p>

				<div className={scss.socials}>
					<a href="#"><FaDiscord /></a>
					<a href="#"><FaInstagram /></a>
					<a href="#"><FaVk /></a>
					<a href="#"><FaLinkedin /></a>
					<a href="#"><FaGithub /></a>
				</div>
			</div>
		</footer>
	)
}

export default Footer
