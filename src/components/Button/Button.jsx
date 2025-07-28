import PropTypes from "prop-types";
import "./button.scss";

export default function Button({variant, size, onClick, children }) {
    return (
        <button onClick={onClick} className={`btn ${variant} ${size}`}>
            {children}
        </button>
    )
}   

Button.propTypes = {
    variant: PropTypes.oneOf(['default', 'primary', 'secondary', 'danger']).isRequired,
    size: PropTypes.oneOf(['sm', 'md', 'lg']).isRequired,
    onClick: PropTypes.func.isRequired,
    children: PropTypes.node.isRequired,
}