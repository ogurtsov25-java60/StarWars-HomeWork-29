import {useEffect, useState} from "react";
import {base_url} from "../utils/constants.js";
import Characteristic from "./Characteristic.jsx";


const AboutMe = () => {
    const [aboutMe, setAboutMe] = useState();
    useEffect(() => {
        fetch(`${base_url}/v1/peoples/1`).then(res => res.json()).then(data => setAboutMe(data)).catch(()=> setAboutMe('Error Loading'));
    },[])
    if(aboutMe){
        return <Characteristic aboutMe={aboutMe}/>
    } else{
        return(
            <p className={"far-galaxy"}>Loading</p>
        )
    }

}

export default AboutMe;