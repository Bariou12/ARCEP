export function LocationSection() {
    // Coordonnées de l'ARCEP Togo à Lomé
    const latitude = 6.1375;
    const longitude = 1.2123;
    const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.5!2d${longitude}!3d${latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMDgnMTUuMCJOIDHCsDEyJzQ0LjMiRQ!5e0!3m2!1sfr!2stg!4v1234567890123!5m2!1sfr!2stg`;

    return (
        <section className="mb-16 bg-[#F8FCFF]">
            <div className="container mx-auto px-4 py-24">
                <div className="mb-8 text-center">
                    <h2 className="md:text-5xl text-4xl font-bold text-primary mb-2">
                        Localisation
                    </h2>
                    <p className="text-lg">
                        Siège de l'ARCEP Togo à Lomé
                    </p>
                </div>

                <div className="rounded-lg overflow-hidden shadow-md">
                    <iframe
                        src={mapUrl}
                        width="100%"
                        height="550"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="w-full"
                    />
                </div>
            </div>
        </section>
    );
}

