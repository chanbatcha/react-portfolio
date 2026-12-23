const Skills=()=>{
    const skills=[
        "Java","OOP","Java 8","SQL","JDBC","Hibernate","HTML","CSS","JavaScript","React","Git","GitHub"
    ];
    return(
        <section className="skills" id="skills">
            <div className="skills-heading">
                <p>WHAT I KNOW</p>
                <h2>Technical <span>Skills</span></h2>
            </div>
            <div className="skills-container">
                {skills.map((skill,index)=>(
                    <div className="skill-card" key={index}>
                {skill}
            </div>
            ))}
            </div>
        </section>
    )
}
export default Skills;