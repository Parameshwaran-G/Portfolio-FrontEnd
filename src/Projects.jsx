import ProjectCard from "./ProjectCard"

function Projects(){
    return (
       <div className="boundary">
            <h1 className="heading">Projects Done</h1>
            <ProjectCard name="Calculator" techstack="HTML5, CSS3, JavaScript"  />
            <ProjectCard name="My Portfolio" techstack="JavaScript, React" />
            <ProjectCard name="Student Management API" techstack="Springboot, PostgreSQL" />
        </div>
    )
}

export default Projects