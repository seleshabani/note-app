

import HomeIcon from '@/assets/images/Home.svg?react'
import SearchIcon from '@/assets/images/Search.svg?react'
import ArchiveIcon from '@/assets/images/Archive.svg?react'
import TagsIcon from '@/assets/images/Tag.svg?react'
import SettingsIcon from '@/assets/images/Setting.svg?react'
import "./MenuBar.scss";

export default function MenuBar({isTablet}){
    return(
        <div className="menu-bar">
            {isTablet ? <MenuBar.Tab/> : <MenuBar.Mobile/>}
        </div>
    );
}

MenuBar.Tab = function MenuBarTab(){

    const TabItem = ({Icon, title}) => {
        return (
            <div className="tab-item">
                <Icon/>
                <p>{title}</p>
            </div>
        );
    }

    return(
        <div className="tab">
            <TabItem Icon={HomeIcon} title="Home"/>
            <TabItem Icon={SearchIcon} title="Search"/>
            <TabItem Icon={ArchiveIcon} title="Archived"/>
            <TabItem Icon={TagsIcon} title="Tags"/>
            <TabItem Icon={SettingsIcon} title="Settings"/>
        </div>
    );
}

MenuBar.Mobile = function MenuBarMobile(){
    const MobileItem = ({Icon}) => {
        return (
            <div className="mobile-tab-item">
                <Icon/>
            </div>
        );
    }
    return(
        <div className="mobile-tab">
            <MobileItem Icon={HomeIcon}/>
            <MobileItem Icon={SearchIcon}/>
            <MobileItem Icon={ArchiveIcon}/>
            <MobileItem Icon={TagsIcon}/>
            <MobileItem Icon={SettingsIcon}/>
        </div>
    );
}