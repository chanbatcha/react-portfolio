import SpaceNavbar from "./SpaceNavbar";
import SpaceHero from "./SpaceHero";
import SpaceSection from "./SpaceSection";
import SpaceFooter from "./SpaceFooter";

import "./spacex.css";

const SpaceX = () => {

    return (
        <div className="home">

            <SpaceNavbar />

            <SpaceHero />

            <SpaceSection
                id="vehicles"
                subtitle="ADVANCING HUMAN SPACEFLIGHT"
                title="FALCON 9"
                description="A reusable, two-stage rocket designed and manufactured by SpaceX."
                image="https://images.unsplash.com/photo-1517976487492-5750f3195933"
                button="EXPLORE FALCON 9"
            />

            <SpaceSection
                id="human"
                subtitle="TAKING HUMANS TO SPACE"
                title="DRAGON"
                description="The spacecraft designed to carry humans and cargo to orbit and beyond."
                image="https://images.unsplash.com/photo-1451187580459-43490279c0fa"
                button="EXPLORE DRAGON"
            />

            <SpaceSection
                id="starlink"
                subtitle="CONNECTING THE WORLD"
                title="STARLINK"
                description="High-speed internet access across the globe."
                image="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa"
                button="DISCOVER STARLINK"
            />

            <SpaceSection
                id="starshield"
                subtitle="SECURE SPACE TECHNOLOGY"
                title="STARSHIELD"
                description="Advanced space technology designed for government applications."
                image="https://images.unsplash.com/photo-1462331940025-496dfbfc7564"
                button="LEARN MORE"
            />

            <SpaceSection
                id="terafab"
                subtitle="BUILDING THE FUTURE"
                title="TERAFAB"
                description="Exploring the future of advanced technology and manufacturing."
                image="https://images.unsplash.com/photo-1517976487492-5750f3195933"
                button="LEARN MORE"
            />

            <SpaceSection
                id="company"
                subtitle="THE FUTURE IS OURS TO BUILD"
                title="MAKING HISTORY"
                description="Revolutionizing space technology to make humanity multiplanetary."
                image="https://images.unsplash.com/photo-1517976487492-5750f3195933"
                button="ABOUT SPACEX"
            />

            <SpaceSection
                id="shop"
                subtitle="OFFICIAL SPACE X STORE"
                title="SPACEX SHOP"
                description="Explore SpaceX merchandise and collections."
                image="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa"
                button="VISIT SHOP"
            />

            <SpaceFooter />

        </div>
    );
};

export default SpaceX;
