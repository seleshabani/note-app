import React, { useState } from "react";
import "./pageheader.scss";
import Input from "../Input/Input";
import Icon from "../Icon/Icon";
import Logo from "../Logo/Logo";





export default function PageHeader() {
    const [isControlOpen, setIsControlOpen] = useState(false);

    const toggleControl = () => {
        setIsControlOpen(!isControlOpen);
    };

    return (
        <div className="page-header">
            <div className="page-header-desktop">
                <div className="page-header-title">All Notes</div>
                <div className="page-header-actions">
                    <Input
                        name="search"
                        value=""
                        onChange={() => {}}
                        placeholder="Search by title, content, or tags…"
                        variant="default"
                    />
                    <Icon name="icon-settings" size={24} color="{$neutral-600}" className="icon" />
                </div>
            </div>

            <div className="page-header-mobile">
                <div className="logo-container">
                    <Logo width={28} height={28}/>
                </div>
            </div>
        </div>
    );
}