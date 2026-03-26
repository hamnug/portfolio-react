import React from "react";
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/about_profile.svg'

const About = () => {
    return (
        <div id="about" className="about">
            <div className="about-title">
                <h1>About me</h1>
                <img src={theme_pattern} alt="" />
            </div>
            <div className="about-sections">
                <div className="about-left">
                    <img src={profile_img} alt="" />
                </div>
                <div className="about-right">
                    <div className="about-para">
                        <p>Saya adalah seorang Web Developer dan Graphic Designer yang memiliki ketertarikan besar dalam menciptakan solusi digital yang tidak hanya fungsional, tetapi juga memiliki nilai estetika yang kuat. Dengan pengalaman dalam pengembangan aplikasi berbasis web, saya terbiasa membangun sistem yang terstruktur, efisien, dan mudah digunakan.</p>
                        <p>Saat ini, saya juga tertarik mengembangkan ide bisnis di bidang fashion dengan pendekatan digital, serta terus mengeksplorasi berbagai peluang kreatif dan teknologi baru untuk meningkatkan skill dan kontribusi saya di dunia digital.</p>
                    </div>
                    <div className="about-skills">
                        <div className="about-skill"><p>HTML & CSS</p><hr style={{ width:"50%" }} /></div>
                        <div className="about-skill"><p>Javascript</p><hr style={{ width:"70%" }} /></div>
                        <div className="about-skill"><p>React JS</p><hr style={{ width:"60%" }} /></div>
                        <div className="about-skill"><p>Laravel</p><hr style={{ width:"80%" }} /></div>
                    </div>
                </div>
            </div>
            <div className="about-achievements">
                <div className="about-achievement">
                    <h1>3+</h1>
                    <p>YEARS OF EXPERIENCE</p>
                </div>
                <hr />
                <div className="about-achievement">
                    <h1>20+</h1>
                    <p>PROJECT COMPLETED</p>
                </div>
                <hr />
                <div className="about-achievement">
                    <h1>5+</h1>
                    <p>HAPPY CLIENTS</p>
                </div>
            </div>
        </div>
    )
}

export default About