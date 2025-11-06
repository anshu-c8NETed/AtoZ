import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { useLocation } from 'react-router-dom'

const Stairs = ({ children }) => {
    const currentPath = useLocation().pathname
    const stairParentRef = useRef(null)
    const pageRef = useRef(null)

    useGSAP(() => {
        const tl = gsap.timeline()
        
        tl.to(stairParentRef.current, {
            display: 'block',
            duration: 0
        })
        tl.from('.stair', {
            height: 0,
            stagger: { amount: -0.2 },
            ease: 'power2.inOut'
        })
        tl.to('.stair', {
            y: '100%',
            stagger: { amount: -0.25 },
            ease: 'power2.inOut'
        })
        tl.to(stairParentRef.current, {
            display: 'none',
            duration: 0
        })
        tl.to('.stair', {
            y: '0%',
            duration: 0
        })

        gsap.from(pageRef.current, {
            opacity: 0,
            delay: 1.3,
            scale: 1.2,
            duration: 0.8,
            ease: 'power2.out'
        })
    }, [currentPath])

    return (
        <>
            <div ref={stairParentRef} className='h-screen w-full fixed z-50 top-0 pointer-events-none hidden'>
                <div className='h-full w-full flex'>
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className='stair h-full w-1/5 bg-black' />
                    ))}
                </div>
            </div>
            <div ref={pageRef}>
                {children}
            </div>
        </>
    )
}

export default Stairs