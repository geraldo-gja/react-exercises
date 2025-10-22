import { Link } from "react-router-dom";

export default function About() {
    return (
        <div>   
            <h1>About</h1>
            <Link to="/">Home</Link> <br />
            <Link to="/contact">Contact</Link>
        </div>
    )   
}