import { Link } from "react-router"
import Sample from "../../images/Sample.jpg"
import Group from "../../images/Group.mp4"
import "./home.css"

export default function Home() {
    return (
        <>
            <div className="welcome">
                <img src={Sample} alt="Spotlight Photos" className="spotlight" />
                <section className="welcome-text">
                    <h2>Welcome to The Cozy Café</h2>
                    <p>Where comfort meets craft.</p>
                    <p>Step inside and slow down with the simple pleasures. The rich aroma of freshly brewed coffee, the delicate warmth of steeped tea, and the quiet hum of good company. Whether you’re here to work, unwind, or share a moment with friends, The Cozy Café is your corner of calm in a busy world.</p>
                    <p>Sip, savor, and stay awhile.</p>
                </section>
            </div>
            <div className="welcome2">
                <section className="menu-text">
                        <h2>Freshly Brewed & Made with Care</h2>
                        <p>Discover our signature drinks, house-made pastries, and seasonal favorites crafted to warm the heart. From bold espresso to calming herbal tea, there’s a cup for every kind of cozy.</p>
                        <Link to="/menu">
                            <button className="menu-btn">View Our Menu</button>
                        </Link>
                </section>
                <video className="home-vid" autoPlay muted playsInline>
                    <source src={Group} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </div>
        </>
    )
}