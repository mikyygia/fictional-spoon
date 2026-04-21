import amongUs from "../assets/among-us-crewmates.avif";
import ufo from "../assets/ufo.png";
import "../index.css";

export default function Home (){
    return (
        <div className="home">
            <h1>Welcome to the Crewmate Creator!</h1>
            <p>Here is where you can create your own set of crewmate before sending them off into space.</p>

            <img src={amongUs} alt="among us crewmates" />
            <br />
            <img src={ufo} alt="ufo from among us" className="ufo-img"/>
        </div>
    );
}