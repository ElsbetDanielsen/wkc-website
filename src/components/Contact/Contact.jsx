function Contact() {

    const Title = () => {
        return (
            <h2 className="font-bold text-base uppercase lg:text-base">Kontakt</h2>
        )
    }

    const InfoAboutMe = () => {
        return (
            <>
                <p className="text-xs lg:text-base">Video- og fotograf Wiktor Konrad Czasak</p>
                <p className="text-xs lg:text-base">Bosat i Viborg, Danmark</p>
                <p className="text-xs lg:text-base">FTP elev på Media College Denmark</p>
                <p className="mb-6 text-xs xxs:w-96 lg:w-auto lg:text-base">Jeg tilbyder både portrætfotografier og videooptagelser til events.</p>
            </>
        )
    }

    const ContactInfo = () => {
        return (
            <>
                <p className="text-xs lg:text-base"><strong>Telefon:</strong> +45 29 83 71 66</p>
                <p className="text-xs lg:text-base"><strong>E-mail:</strong> wiktorphotokonrad@gmail.com</p>
                <p className="text-xs xxs:w-96 lg:w-auto lg:text-base">Jeg ser frem til at høre fra dig! Kontakt mig gerne, og lad os sammen skabe noget særligt.</p>
            </>
        )
    }

    return (
        <div className="flex justify-center">
            <div className="flex xxs:flex-col xxs:mt-40 sm:flex-row md:mt-36">
                <img src="/assets/img/wkc.jpeg" className="h-30 sm:mt-6 object-contain" />

                <div className="xs:mx-0 leading-loose sm:mx-6 xxs:mb-14 md:mt-1">
                    <Title />
                    <div className="text-base">
                        <InfoAboutMe />
                        <ContactInfo />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact