import PropTypes from "prop-types";
import "./button.scss";

export default function Button({ label, variant, size, onClick }) {
    return (
        <button onClick={onClick} className={`btn ${variant} ${size}`}>
            {label}
        </button>
    )
}   

Button.propTypes = {
    label: PropTypes.string.isRequired,
    variant: PropTypes.string.isRequired,
    size: PropTypes.string.isRequired,
    onClick: PropTypes.func.isRequired,
}