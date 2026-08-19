import streetPics from "../../hooks/streetData"

function Street() {

    return (
        <div className="xxs:mx-14 xxs:mt-10 xxs:columns-2 md:columns-3 gap-4 md:mt-6 mb-3">
            {streetPics.map((item, index) => {
                return <img key={index} src={item.src} className="w-full mb-4" loading="lazy" />
            })}
        </div>
    )
}

export default Street