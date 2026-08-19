import { Link } from "react-router-dom"

function HomeContent() {

    const Title = () => {
        return (
            <h2 className='flex justify-center text-white tracking-wider mb-10 xxs:text-base md:text-sm'>Magien starter med et klik</h2>
        )
    }

    const LinkButton = () => {
        return (
            <Link to='/film' className="bg-transparent border border-white rounded-lg p-3 px-28 uppercase text-white text-center xxs:text-xs md:text-base hover:text-black hover:bg-white transition-all ease-in-out duration-500">Se mere</Link>
        )
    }

    return (
        <div className="absolute z-10 flex justify-center items-center flex-col h-screen w-screen">
            <Title />
            <LinkButton />
        </div>
    )
}

export default HomeContent