import "../assets/style/login.css"
export default function LandingPage({loginGoogle}){
    return (
    <>
            <div className="login-container">
                <div className="header-login">
                    <h1>Your connection awaits!</h1>
                    <h4>Start meeting new people here</h4>
                </div>
                <div className="middle-login-container">
                    <p>Sign in with Your Google account</p>
                    <div className="button-login" onClick={loginGoogle}>
                        <img className="g-logo" src="../src/assets/images/Asset_UI_Logo_Google.png"/>
                        <p>Continue with Google </p> 
                    </div>
                </div>
                <div className="footer">
                    <p>Your data will only be used for this event</p>
                </div>
            </div>
        </>)
}