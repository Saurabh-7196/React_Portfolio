import './Hero.css'
import profile_img from '../../assets/profile_img.png'

const Hero = () => {
  return (
    <div className='hero'>
        <img src={profile_img} alt="Profile Image" />
        <h1><span>I'm Saurabh T,</span> Frontend React js Developer from India</h1>
        <p>I'm a passionate Frontend Developer who loves to build amazing things with React js. I'm currently working on a project to help people in need. I'm also a big fan of open source and contributing to projects.</p>
        <div className="hero-action">
            <div className="hero-connect">Connect With Me</div>
            <div className="hero-resume">My Resume</div>
        </div>
    </div>
  )
}

export default Hero