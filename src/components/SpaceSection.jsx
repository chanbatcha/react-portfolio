
const SpaceSection = ({ id, subtitle, title, description, image, button }) => {

    return (
        <section
            id={id}
            className="space-section"
            style={{
                backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.65), rgba(0,0,0,0.1)), url(${image})`
            }}
        >

            <div className="section-content">

                <p className="section-subtitle">
                    {subtitle}
                </p>

                <h1>{title}</h1>

                <p className="section-description">
                    {description}
                </p>

                <a href="#shop" className="hero-btn">
                    {button}
                </a>

            </div>

        </section>
    );
};

export default SpaceSection;
