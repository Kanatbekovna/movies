'use client'
import { FC, ReactNode } from 'react'
import scss from './Layout.module.scss'
import Header from './header/Header'
import Footer from './footer/Footer'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

interface LayoutProps {
	children: ReactNode
}
const qeutyClient = new QueryClient()
const LayoutSite: FC<LayoutProps> = ({ children }) => {
	return (
		<div className={scss.Layout}>
			<QueryClientProvider client={qeutyClient}>
				<Header />
				<main>{children}</main>
				<Footer />
			</QueryClientProvider>
		</div>
	)
}

export default LayoutSite
