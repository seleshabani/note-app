import React from "react";
import Button from "../Button/Button";
import "./sidebar.scss";
export default function SideBar() {

    const SideBarNoteNavigation = ({title, date, tags}) => {
        return (
            <div className="note-navigation">
                <h2>{title}</h2>
                <div className="tags">
                    {tags.map((tag, index) => (
                        <span key={index}>{tag}</span>
                    ))}
                </div>
                <p>{date}</p>
            </div>
        );
    };

    return (
        <div className="sidebar">
            <div className="cta">
                <Button variant="primary" size="lg">+ create New Note</Button>
            </div>
            <SideBarNoteNavigation title="React Performance Optimization" date="2025-11-10" tags={["Dev", "React"]}/>
            <SideBarNoteNavigation title="Japan travel planning" date="2025-11-10" tags={["Travel", "Personnal"]}/>
        </div>
    );
}