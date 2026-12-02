'use client'

// libraries
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

export default function Map() {

	const sectionRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        if (!sectionRef.current) return

        gsap.from('.iframe', {
            clipPath: 'inset(75% 75% 75% 75%)',
            scrollTrigger: {
                scroller: document.getElementById('viewport') as HTMLElement,
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom bottom',
                scrub: true
            }
        })
    }, {
        scope: sectionRef
    })

	return (
		<section
            className='bg-black w-full overflow-hidden py-8 sm:py-10 md:py-15'
            ref={sectionRef}
        >
            <div className='base-container'>
                <div className='iframe relative overflow-hidden w-full h-[60svh] grayscale-100 rounded-sm sm:rounded-md md:rounded-lg bg-gray-200'>
                    <iframe
                        src='https://www.google.com/maps?q=Rua+Emiliano+Perneta%2C+466%2C+Centro%2C+Curitiba+-+PR%2C+80420-080&output=embed'
                        width='600'
                        height='450'
                        allowFullScreen
                        loading='lazy'
                        referrerPolicy='no-referrer-when-downgrade'
                        className='w-full h-full border-none!'
                    />
                </div>
            </div>
        </section>
    )
}