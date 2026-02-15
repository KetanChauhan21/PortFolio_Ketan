import React, { useEffect, useState } from 'react'
import { cn } from '../lib/utils'
import { Menu, X } from 'lucide-react';

const navItem = [
    { Id: 20, "name": "Home", href: "#home" },
    { Id: 21, "name": "About", href: "#about" },
    { Id: 22, "name": "Skill", href: "#skill" },
    { Id: 23, "name": "Project", href: "#project" },
    { Id: 24, "name": "Contact", href: "#contact" },
]


const NavBar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        }
        return () => {
            window.removeEventListener('scroll', handleScroll);
        }
    }, [])

    console.log("done")

    return (
        <nav className={cn("fixed w-full z-40 transition-all duration-300", isScrolled ? "py-3 bg-background/80 backdrop-blur-md shadow-xs" : "py-5")}>
            <div className='container flex items-center justify-between'>
                <a className="text-xl front-bold text-primary flex item-center" href="#hero">
                    <span className='relative z-10'>
                        <span className='text-glow text-foreground'>Perfect</span>{" "} PortFolio
                    </span>
                </a>

                {/* Desktop version */}
                <div className='hidden md:flex space-x-8'>
                    {navItem.map((val) => {
                        return (
                            <>
                                <a key={val.Id} className='text-foreground/80 hover:text-primary transition-colors duration-300' href={val.href}>{val.name}</a>
                            </>
                        )
                    })}
                </div>

                {/* Mobile  */}

                <button
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                    className="
                        md:hidden
                        p-2
                        rounded-lg
                        bg-gray-800
                        text-foreground
                        z-50
                    "
                    aria-level={isMenuOpen?"Close Menu":"Open Menu"}
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>


                <div className={cn(
                    "fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center",
                    "transition-all duration-300 md:hidden",
                    isMenuOpen
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none"
                )}>
                    <div className='flex flex-col space-y-8 text-xl'>
                        {navItem.map((val) => {
                            return (
                                <>
                                    <a onClick={() => setIsMenuOpen(false)} key={val.Id} className='text-foreground/80 hover:text-primary transition-colors duration-300' href={val.href}>{val.name}</a>
                                </>
                            )
                        })}
                    </div>
                </div>

            </div>
        </nav>
    )
}

export default NavBar
