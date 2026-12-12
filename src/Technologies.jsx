import TechnologyCard from "./TechnologyCard"
import './Technologies.css'

function Technologies(){
    return (
        <div className="boundary">
            <h1 className="heading">Technologies Known</h1>
            <TechnologyCard name="React"/>
            <TechnologyCard name="Springboot"/>
            <TechnologyCard name="FastApi"/>
        </div>
    )
}

export default Technologies