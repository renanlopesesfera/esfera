// svg
import Facebook from '@/assets/svg/social/facebook.svg'
import Linkedin from '@/assets/svg/social/linkedin.svg'
import Instagram from '@/assets/svg/social/instagram.svg'

// pages
export const pages = {
	home: '/',

	// regular pages
	about: '/sobre',
	services: '/sobre#servicos',
	portfolio: '/portfolio',
	portfolio_inner: '/portfolio/inner',
	contact: '/contato',

	// privacy
	privacy: '/politica-de-privacidade',

	// ethics (canal de denúncia)
	ethics: '/etica',

	// others
	error: '/404'
}

// documents
export const documents = {
	ethicsCode: '/pdf/codigo-de-etica-esfera.pdf'
}

// social
export const social = {
	facebook: 'https://facebook.com/AgenciaEsfera/',
	linkedin: 'https://linkedin.com/company/agencia-esfera',
	instagram: 'https://instagram.com/agencia_esfera/'
}

// contact
export const contact = {
	phone: '(41) 3340-4300',
	email: 'administrativo@agenciaesfera.com.br',
	address: 'Rua Emiliano Perneta, 466 - Sala 1701 - Centro, Curitiba - PR, 80420-080',
	gmaps: 'https://www.google.com/maps/search/?api=1&query=Rua+Emiliano+Perneta%2C+466%2C+Curitiba+-+PR%2C+80420-080'
}

// social links
export const socialLinks = [
	{
		icon: Instagram,
		name: 'Instagram',
		href: social.instagram
	},
	{
		icon: Facebook,
		name: 'Facebook',
		href: social.facebook
	},
	{
		icon: Linkedin,
		name: 'Linkedin',
		href: social.linkedin
	}
]