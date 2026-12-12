import './Card.css'

function ProjectCard({name,techstack,link}) {
    return (
       <div className="card-section">
            <h3 className="name">{name}</h3>
            <h5 className="techstack">{techstack}</h5>
            <h5 className="link"><a href={link}>To See</a></h5>
        </div>  
    )
}

export default ProjectCard