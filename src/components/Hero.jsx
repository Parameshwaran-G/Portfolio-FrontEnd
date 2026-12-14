import './Hero.css'
import myimage from '../asserts/my-image-without-background.png'
import background_image from '../asserts/backgraound-image.jpg'

function Hero(){
    return(
        <section className="main-container" style={{backgroundImage : `url(${background_image})`, backgroundSize:'cover', backgroundPosition:'center'}}>
            <section className="info-section">
                <img src={myimage} alt="" srcset="" height={250} width={200} className='my-image' />
                <h1 className='my-name'>Parameshwaran G</h1>
                <div className='line'></div>
                <div className='qualification-section'>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1f1f1f" style={{marginTop:"5px"}}><path d="M12,21L5,17.2v-6L1,9L12,3L23,9v8H21V10.1l-2,1.1v6L12,21Zm0-8.3L18.85,9L12,5.3L5.15,9L12,12.7Zm0,6.03l5-2.7V12.25L12,15L7,12.25v3.77l5,2.7Zm0-6.03Zm0,2.25Zm0,0Z"/></svg>
                    <h3 className='qualification'>Final Year Computer Science Engineering Student</h3>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1f1f1f"><path d="M2,21V4.75L7,1l5,3.75V7H22V21H2Zm2-2H6V17H4v2Zm0-4H6V13H4v2Zm0-4H6V9H4v2ZM4,7H6V5H4V7ZM8,7h2V5H8V7ZM8,19H20V9H8V19Zm6-6V11h4v2H14Zm0,4V15h4v2H14Zm-4-4V11h2v2H10Zm0,4V15h2v2H10Z"/></svg>
                    <h3 className="college">V.S.B Engineering College</h3>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1f1f1f"><path d="M6,17L1,12L6,7L7.4,8.4L3.83,12L7.4,15.6L6,17Zm4.45,3.3l-1.9-0.6l5-16l1.9,0.6l-5,16ZM18,17l-1.4-1.4L20.18,12L16.6,8.4L18,7l5,5l-5,5Z"/></svg>
                    <h3 className="role">Aspiring Software Engineer</h3>
                </div>
            </section>

            <section className="intro-section">
            <h2 className='greetings'> Hi,I'm Parameshwaran👋🏻 </h2>
            <div className='line-1'></div>
            <p className='introduction'>

I'm a Computer Science Engineering student passionate about building practical software solutions and solving real-world problems through technology.
<br />
I enjoy exploring how applications work behind the scenes, designing efficient backend systems, and developing user-friendly web applications. My technical experience includes Java, Spring Boot, Python, FastAPI, React, JavaScript, and PostgreSQL.
<br />
I believe in continuous learning, experimenting with new technologies, and turning ideas into working solutions. Currently, I'm strengthening my software engineering fundamentals, problem-solving abilities, and exploring the possibilities of AI-driven development.
<br />
**My goal is to become a well-rounded software engineer who builds meaningful, reliable, and scalable solutions.**</p>
            </section>
        </section>
    )
}

export default Hero