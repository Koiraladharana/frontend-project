import { Link } from "react-router";
import './header.css'


export default function Header(){
    return (<><div className="headerDiv">
        <ul>
           <Link to={"/"}><li>Home</li></Link>
            <Link to={"/about"}><li>About</li></Link>
           <Link to={"/contact"}><li>Contact</li></Link>
            <Link to={"/cards"}><li>Students ID Card</li></Link>
        </ul>
        
        </div></>)
}