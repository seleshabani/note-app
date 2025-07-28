import React from "react";
import "./modal.scss";

export default function Modal({ children }) {
    let icon = null;
    let content = null;
    let actions = null;

    React.Children.forEach(children, child => {
        if (!React.isValidElement(child)) return;

        if (child.type === Modal.Icon) {
            icon = child;
        } else if (child.type === Modal.Content) {
            content = child;
        } else if (child.type === Modal.Actions) {
            actions = child;
        }
    });

    return (
        <div className="modal">
            <div className="modal-main">
                <div className="modal-body">
                    {icon}
                    {content}
                </div>
                <hr />
                {actions}
            </div>
        </div>
    );
}

Modal.Icon = function ModalIcon({ children }) {
    return <div className="modal-icon">{children}</div>;
};

Modal.Content = function ModalContent({ children }) {
    return <div className="modal-content">{children}</div>;
};

Modal.Actions = function ModalActions({ children }) {
    return <div className="modal-actions">{children}</div>;
};
