import PropTypes from "prop-types";
import './input.scss';
import Icon from "../Icon";
import { useState, useEffect } from "react";

export default function Input({ label, name, value, onChange, hint, placeholder, variant }) {

    const [isDisabled, setIsDisabled] = useState(false);

    useEffect(() => {
        if (variant === 'disabled') {
            setIsDisabled(true);
        } else {
            setIsDisabled(false);
        }
    }, [variant]);

    return (
        <div className={`input-main-container ${variant}`}>
            <label className="serif-preset-4" htmlFor={name}>{label}</label>
            <div className="input-scd-container">
                <input type="text" id={name} placeholder={placeholder}
                name={name} value={value} onChange={onChange}
                autoComplete="off" disabled={isDisabled} />
            </div>
            <div className="hint-container">
                <Icon name="icon-info-circle" size={16} color="{$neutral-600}" className="icon"  />
                <span className="hint text-preset-6">{hint}</span>
            </div>
        </div>
    )
}

Input.propTypes = {
    label: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
    hint: PropTypes.string.isRequired,
    placeholder: PropTypes.string.isRequired,
    variant: PropTypes.oneOf(['default', 'filled', 'disabled', 'error']).isRequired,

}
    