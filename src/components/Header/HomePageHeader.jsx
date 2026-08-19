import { useEffect } from "react"

function HomePageHeader() {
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
        <div className="flex items-center justify-center absolute z-10 w-full">
            <h1 
                style={headerStyle}
                className="uppercase text-base text-white tracking-wider xxs:mx-10 mt-6 xxs:text-sm md:flex justify-center md:mt-7 md:text-2sm md:transition-all duration-500 lg:text-md">
                Wiktor Konrad Czasak
            </h1>
        </div>
    )
}

export default HomePageHeader