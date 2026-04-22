import amongUs from "../assets/among-us-crewmates.avif";
import "../index.css"
import { supabase } from "../supabaseClient";
import { useState } from "react";

export default function Add(){
    const [name, setName] = useState("");
    const [speed, setSpeed] = useState("");
    const [color, setColor] = useState("");
    const [submitError, setSubmitError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitError("");

        try {
            const { error } = await supabase
                .from("crewmates")
                .insert([{name, speed, color}])
            
            if (error) {
                setSubmitError(error.message ?? "Failed to create crewmate.");
                return;
            }

            alert("successfully added a crewmate!");

            setName("");
            setSpeed("");
            setColor("");
        } catch (err) {
            setSubmitError(err instanceof Error ? err.message : String(err));
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <h1>create a new crewmate</h1>
                <img src={amongUs} alt="" />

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
                                <label htmlFor="brown">rainbow</label>
                            </div>
                        </fieldset>
                    </div>
                </div>
            </div>

            {submitError ? <p role="alert">{submitError}</p> : null}
            <button type="submit">submit</button>
        </form>
    );
}
