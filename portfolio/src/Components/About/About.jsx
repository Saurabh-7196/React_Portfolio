import './About.css'
// import theme_pattern from '../../assets/theme-pattern.svg'
import profile_img from '../../assets/profile_img_2.jpg'

const About = () => {
  return (
    <div className='about'>
      <div className="about-title">
        <h1>About Me</h1>
        {/* <img src={theme_pattern} alt="" /> */}
      </div>
      <div className="about-section">
        <div className="about-left">
          <img src={profile_img} alt="" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>I am a front-end developer with a passion for creating user-friendly and visually appealing websites. I have experience in web development, graphic design, and digital marketing. I am always looking for new challenges and opportunities to grow my skills and knowledge.</p>
            <p>I am currently working as a front-end developer at a leading digital agency. I enjoy working on projects that align with my passion for creating user-friendly and visually appealing websites. I am also actively involved in the tech community and attend local meetups and events to stay up-to-date with the latest trends and technologies.</p>
          </div>
          <div className="about-skills">
            <div className="about-skill"><p>HTML & CSS</p><hr style={{ width: '70%' }} /></div>
            <div className="about-skill"><p>JS</p><hr style={{ width: '80%' }} /></div>
            <div className="about-skill"><p>React JS</p><hr style={{ width: '90%' }} /></div>
            <div className="about-skill"><p>Next JS</p><hr style={{ width: '50%' }} /></div>
          </div>
          <div className="about-achievements">
            <div className="about-achievement">
              <h1>3+</h1>
              <p>Years of experience</p>
            </div>
            <hr />
            <div className="about-achievement">
              <h1>3+</h1>
              <p>Years of experience</p>
            </div>
            <div className="about-achievement">
              <h1>3+</h1>
              <p>Years of experience</p>
            </div>
          </div>
        </div>
      </div>
    </div >
  )
}

export default About