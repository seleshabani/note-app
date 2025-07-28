import PropTypes from "prop-types";

export default function Text({variant, children}) {
    return (
        <p className={`text ${variant}`}>
            {children}
        </p>
    )
}

Text.propTypes = {
    children: PropTypes.node.isRequired,
    variant: PropTypes.string.isRequired,
}
    