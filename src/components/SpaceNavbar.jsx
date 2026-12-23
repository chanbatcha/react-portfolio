
const SpaceNavbar = () => {

    const navlist = [
        "vehicles",
        "human spaceflight",
        "starlink",
        "starshield",
        "spacexsi",
        "terafab",
        "company",
        "shop"
    ];
    return (
        <nav>
            <div className="logo">
                SPACEX
            </div>
            <ul>
                {
                    navlist.map((ele, index) => {
                        return <li key={index}>{ele}</li>
                    })
                }
            </ul>
            <div className="time">
                MENU ☰
            </div>
        </nav>
    )
}
export default SpaceNavbar;
