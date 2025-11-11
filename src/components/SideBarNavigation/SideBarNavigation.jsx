import "./SideBarNavigation.scss"
// import { Link } from "react-router-dom";
import Logo from "../Logo/Logo";
import Home from "@/assets/images/Home.svg?react"
import Archive from "@/assets/images/Archive-line.svg?react"
import Tag from "@/assets/images/Tag.svg?react"

export default function SideBarNavigation(){
    
    const NavigationItem = ({Icon, text}) => {
        return (
            <div className="navigationitem">
                <Icon/>
                <p>{text}</p>
                {/* <Link to={}>{text}</Link> */}
            </div>
        );
    };

    const NavigationTag = ({text}) => {
        return (
            <div className="navigationtag">
                <Tag/>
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
                <NavigationItem Icon={Home} text="All notes"/>
                <NavigationItem Icon={Archive} text="Archived notes"/>
            </div>
            <div className="tags">
                <p className="tag-title">Tags</p>
                <div className="tag-items">
                    <NavigationTag text="Cooking"/>
                    <NavigationTag text="Dev"/>
                    <NavigationTag text="Fitness"/>
                </div>
            </div>
        </div>
    );
}