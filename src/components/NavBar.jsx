import "../index.css"
import { Link } from "react-router-dom";

export default function NavBar () {
    return (
        <div className="navigation-bar">
            <ul>
                <li className="current-page"><Link to="/">home</Link></li>
                <li className=""><Link to="/add-crewmates">add</Link></li>
                <li className=""><Link to="/crewmates-gallery">gallery</Link></li>
            </ul>
        </div>
    );
}