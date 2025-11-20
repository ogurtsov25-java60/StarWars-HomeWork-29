import {base_url} from "../utils/constants.js";

const Characteristic = ({aboutMe}) => {

    return (
        <div>
            <img src={`${base_url}/${aboutMe.image}`} alt={`${aboutMe.name}`} />
            <table className="table table-dark table-striped table-bordered rounded-4">
                <tbody>
                <tr><th>Gender</th><td>{aboutMe.gender}</td></tr>
                <tr><th>Skin Color</th><td>{aboutMe.skin_color}</td></tr>
                <tr><th>Hair Color</th><td>{aboutMe.hair_color}</td></tr>
                <tr><th>Height</th><td>{aboutMe.height}</td></tr>
                <tr><th>Eye Color</th><td>{aboutMe.eye_color}</td></tr>
                <tr><th>Mass</th><td>{aboutMe.mass}</td></tr>
                <tr><th>Birth Year</th><td>{aboutMe.birth_year}</td></tr>
                </tbody>
            </table>
        </div>


    )
}

export default Characteristic;