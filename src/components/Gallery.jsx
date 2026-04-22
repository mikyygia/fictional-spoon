import { supabase } from "../supabaseClient";
import { useState, useEffect } from "react";
import "../index.css"
import outline from "../assets/among-us-outline.png"

export default function Gallery(){
    const [crewmates, setCrewmates] = useState([]);

    useEffect(() => {
        const fetchCrewmates = async () => {
            const { data, error } = await supabase // get data and errors
                .from("crewmates") // from crewmates table
                .select("*") // get all rows
                .order("created_at", {ascending: false})

            if (!error) setCrewmates(data);
        }



        fetchCrewmates();
    }, []);

    return (
        <div>
            <h1>your crewmate gallery!</h1>

            {crewmates.length != 0
            ? 
                crewmates.map((c)=> {
                return (
                    <div key={c.id} className={`crewmate ${c.color}`}>
                        <img src={outline} alt="among us outline" />
                        <p>name: {c.name}</p>
                        <p>speed: {c.speed}</p>
                        <p>color: {c.color}</p>

                        <button className="edit-crewmate">edit crewmate</button>
                    </div>
                    )
                })
            :
                <p>No crewmates yet 👀</p>
            }
        </div>
    );
}