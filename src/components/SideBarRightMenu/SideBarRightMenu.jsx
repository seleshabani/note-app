//import { FaUser } from "react-icons/fa";
import "./SideBarRightMenu.scss";
import Delete from "@/assets/images/Delete.svg";
import Archive from "@/assets/images/Archive.svg";

export default function SideBarRightMenu() {

    const SideBarRightMenuItem = ({icon, title}) => {
        return (
            <div className="sidebar-right-menu-item">
                <img src={icon} alt="" />
                {title}
            </div>
        );
    };


    return (
        <div className="sidebar-right-menu">
            <SideBarRightMenuItem icon={Archive} title="Archive Note" />
            <SideBarRightMenuItem icon={Delete} title="Delete Note" />
        </div>
    );
}