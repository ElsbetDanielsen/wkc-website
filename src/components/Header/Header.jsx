import { useEffect } from "react"

function Header() {
    useEffect(() => {
        const link = document.createElement('link')
        link.href = 'https://fonts.googleapis.com/css2?family=Nova+Square&display=swap'
        link.rel = 'stylesheet'
        document.head.appendChild(link)
    }, [])

    const headerStyle = {
        fontFamily: "'Nova Square', sans-serif",
    }

    return (
        <h1
            style={headerStyle}
            className="uppercase tracking-wider xxs:mx-10 mt-6 xxs:text-base md:flex justify-center md:mt-7 md:text-2sm md:transition-all duration-500 lg:text-md"
        >
            Wiktor Konrad Czasak
        </h1>
    )
}

export default Header