import React from "react";
import './Hero.css'
import profile_img from '../../assets/profile_img.svg'
import qr_img from '../../assets/frame.svg'

const Hero = () => {
    return (
        <div id="home" className="hero">
            <img src={profile_img} alt="" />
            <h1><span>I'm Muhammad Ilham Nugraha,</span> Web Developer based in Indonesia.</h1>
            <p>Seorang Web Developer yang fokus menciptakan website yang efisien, responsif, dan menarik secara visual.</p>
            <div className="hero-action">
                <div className="hero-qr">
                    <img src={qr_img} alt="" />
                </div>
            </div>
        </div>
    )
}

export default Hero