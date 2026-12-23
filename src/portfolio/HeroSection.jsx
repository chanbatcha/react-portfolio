const HeroSection=()=>{
    return(
        <section className="home">
        <div className="hero-section">
                <p className="intro">HELLO, I'M</p>
                <h1>
                    Chan Batcha <span>.</span>
                </h1>
                <h2>Java Backend Developer</h2>

                <p className="description">
                    I'm an Electronics and Communication Engineering
          graduate passionate about Java development,
          backend technologies and building practical
          software applications.
          </p>

          <div className="home-buttons">
          <a href="#projects" className="btn">
            View Projects
          </a>

          <a href="/resume.pdf" className="btn btn-outline" download>
            Download Resume
          </a>
        </div>

      </div>

      <div className="home-image">
        <img src="/Image.jpeg" alt="Chanbatcha - Java Backend Developer" />
      </div>

    </section>
  )
}

export default HeroSection;