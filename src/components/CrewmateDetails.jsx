import { supabase } from "../supabaseClient";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function CrewmateDetails () {
    const { id } = useParams();
    const navigate = useNavigate();

    const [crewmates, setCrewmates] = useState("");
    const [name, setName] = useState("");
    const [speed, setSpeed] = useState("");
    const [color, setColor] = useState("");

    useEffect(() => {
        const fetchCrewmates = async () => {
            const { data, error} = await supabase
                .from("crewmates")
                .select("*")
                .eq("id", id)
                .single()
            
            if (!error) {
                setCrewmates(data);
                setName(data.name);
                setSpeed(data.speed);
                setColor(data.color);
            } else {
                console.log(error);
            }
        };

        fetchCrewmates();
    }, [id]);

    const handleUpdate = async () => {
        const { error } = await supabase
            .from("crewmates")
            .update({
                name,
                speed,
                color
            })
            .eq("id", id)
        
        if (!error) alert("Updated!");
    };

    const handleDelete = async () => {
        const { error } = await supabase
            .from("crewmates")
            .delete()
            .eq("id", id)
        
        if (!error) navigate("/crewmates-gallery");
    };

    if (!crewmates) return <p>Loading...</p>;

    return (
        <div>
            <h1>crewmate detail</h1>
            {/* existing detail */}
            <p>name: {name}  |  speed: {speed} mph  |  color: {color}</p>

            {/* modifyable details */}
            <div className="options">
                <div className="options-">
                    Name:
                    <input 
                        type="text" 
                        placeholder="crewmate's name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />
                </div>
                <div className="options-">
                    speed (mph):
                    <input
                        type="text" 
                        placeholder="speed in mph"
                        value={speed}
                        onChange={e => setSpeed(e.target.value)}
                    />
                </div>

                <div>
                    Colors:
                    <fieldset>
                        <div>
                            <input
                                type="radio"    
                                id="red"
                                name="color"
                                value="red"
                                checked={color === "red"}
                                onChange={e => setColor(e.target.value)}
                            />
                            <label htmlFor="red">red</label>
                        </div>
                        
                        <div>
                            <input
                                type="radio"    
                                id="green"
                                name="color"
                                value="green"
                                checked={color === "green"}
                                onChange={e => setColor(e.target.value)}
                            />
                            <label htmlFor="green">green</label>
                        </div>

                        <div>
                            <input
                                type="radio"    
                                id="blue"
                                name="color"
                                value="blue"
                                checked={color === "blue"}
                                onChange={e => setColor(e.target.value)}
                            />
                            <label htmlFor="blue">blue</label>
                        </div>

                        <div>
                            <input
                                type="radio"    
                                id="purple"
                                name="color"
                                value="purple"
                                checked={color === "purple"}
                                onChange={e => setColor(e.target.value)}
                            />
                            <label htmlFor="purple">purple</label>
                        </div>

                        <div>
                            <input
                                type="radio"    
                                id="yellow"
                                name="color"
                                value="yellow"
                                checked={color === "yellow"}
                                onChange={e => setColor(e.target.value)}
                            />
                            <label htmlFor="yellow">yellow</label>
                        </div>

                        <div>
                            <input
                                type="radio"    
                                id="orange"
                                name="color"
                                value="orange"
                                checked={color === "orange"}
                                onChange={e => setColor(e.target.value)}
                            />
                            <label htmlFor="orange">orange</label>
                        </div>

                        <div>
                            <input
                                type="radio"    
                                id="pink"
                                name="color"
                                value="pink"
                                checked={color === "pink"}
                                onChange={e => setColor(e.target.value)}
                            />
                            <label htmlFor="pink">pink</label>
                        </div>

                        <div>
                            <input
                                type="radio"    
                                id="brown"
                                name="color"
                                value="brown"
                                checked={color === "brown"}
                                onChange={e => setColor(e.target.value)}
                            />
                            <label htmlFor="brown">brown</label>
                        </div>
                    </fieldset>
                </div>
            </div>

            <button onClick={handleUpdate}>update</button>
            <button onClick={handleDelete}>delete</button>
        </div>
    );
}