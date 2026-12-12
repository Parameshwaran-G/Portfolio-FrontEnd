import './Card.css'

function TechnologyCard({name}) {
    return(
        <div className="card-section">
            <h3 className="name">{name}</h3>
        </div>
    )
}

export default TechnologyCard