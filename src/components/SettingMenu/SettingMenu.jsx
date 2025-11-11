import "./SettingMenu.scss";
import Sun from "@/assets/images/Sun.svg";
import Type from "@/assets/images/Type.svg";
import Lock from "@/assets/images/icon-lock.svg";
import Logout from "@/assets/images/Logout.svg";


export default function SettingMenu(){
    
    const SettingMenuItem = ({icon, title}) => {
        return(
            <div className="setting-menu-item">
                <img src={icon} alt="" />
                <p>{title}</p>
            </div>
        );
    }
    return(
        <div className="setting-menu">
            <SettingMenuItem icon={Sun} title="Color theme" />
            <SettingMenuItem icon={Type} title="Font theme" />
            <SettingMenuItem icon={Lock} title="Change password" />
            <hr />
            <SettingMenuItem icon={Logout} title="Logout" />
        </div>
    );
}