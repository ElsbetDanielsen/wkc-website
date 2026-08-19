import { Link } from 'react-router-dom'
import { icons } from "../../services/Icons"

function Socials() {
    return (
        <div className="fixed left-0 top-1/2 -translate-y-1/2 flex flex-col items-center space-y-2">
            <Link to="https://www.instagram.com/foto_fuel/" className='ml-1 cursor-pointer text-sm'>{icons["ig"]}</Link>
            <p className='rotate-90 text-xxs text-gray-700'>//</p>
            <Link to="https://www.youtube.com/@foto_fuel815" className='ml-1 cursor-pointer text-sm'>{icons["yt"]}</Link>
        </div>
    )
}

export default Socials