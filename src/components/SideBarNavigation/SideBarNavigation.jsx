import "./SideBarNavigation.scss"
// import { Link } from "react-router-dom";
import Logo from "../Logo/Logo";

export default function SideBarNavigation(){
    
    const NavigationItem = ({icon, text}) => {
        return (
            <div>
                <img src={icon} alt="" />
                <p>{text}</p>
                {/* <Link to={}>{text}</Link> */}
            </div>
        );
    };

    const NavigationTag = ({text}) => {
        return (
            <div>
                <p>{text}</p>
            </div>
        );
    }
    
    return(
        <div className="sidebarnavigation">
            <div className="logo">
                <Logo/>
            </div>
            <div className="navigations">
                <NavigationItem icon={""} text="All notes"/>
                <NavigationItem icon={""} text="Archived notes"/>
            </div>
            <div className="tags">
                <NavigationTag text="Cooking"/>
                <NavigationTag text="Dev"/>
                <NavigationTag text="Fitness"/>
            </div>
        </div>
    );
}