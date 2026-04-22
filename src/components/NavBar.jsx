import "../index.css"
import { NavLink  } from "react-router-dom";

export default function NavBar ( {page} ) {
    return (
        <div className="navigation-bar">
            <ul>
                <li>
                    <NavLink to="/" className={({ isActive }) => isActive ? "current-page" : ""}>
                        home
                    </NavLink >
                </li>

                <li>
                    <NavLink to="/add-crewmates" className={({ isActive }) => isActive ? "current-page" : ""}>
                        add
                    </NavLink >
                </li>

                <li>
                    <NavLink to="/crewmates-gallery" className={({ isActive }) => isActive ? "current-page" : ""}>
                        gallery
                    </NavLink >
                </li>
            </ul>
        </div>
    );
}