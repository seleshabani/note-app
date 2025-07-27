import PropTypes from "prop-types";

export default function Text({value, variant}) {
    return (
        <p className={`text ${variant}`}>{value}</p>
    )
}

Text.propTypes = {
    value: PropTypes.string.isRequired,
    variant: PropTypes.string.isRequired,
}
    