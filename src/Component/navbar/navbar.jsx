import Switches from "../switch"
import "./navbar.css"
import { useNavigate } from "react-router-dom"
const Navbar = ({ mood, setMood }) => {
    let navigate = useNavigate()
    const handlenavigation = () => {
        navigate("/")
    }
    return (
        <>
            <div className="navbar-box" style={{ background: mood ? "linear-gradient(to bottom, #010943, #030303)" : "", color: "white" }}>
                <section className="navbar-heading" onClick={handlenavigation}>
                    <h1><i>LATEST</i></h1>
                    <h3>News</h3>
                </section>
                <Switches setMood={setMood} />
            </div>
        </>
    )
}

export default Navbar