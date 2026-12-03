import logo from "../assets/images/Logo2Be1.png"
import "../assets/style/landing.css"

export default function LandingPage({ click }) {
    return (
        <>
            <div className="landing-container">
                <div className="landing-body-container">
                    <div className="header">
                        <img className="logo-hero" src={logo} alt="logo" />
                        {/* <h1 className="header-landing landing-font">Two Be One</h1> */}
                    </div>
                    
                    <div className="middle-container">
                        <h1>Meet Someone New.</h1>
                        <p>Let Connection come <i>Naturally</i>.</p>
                    </div>
                                                                                                                                                                                                                                                        
                    <div className="landing-btn-container">      
                        <button className="landing-button" onClick={click}>
                            Let's Connect
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}