import PropTypes from "prop-types";
import './logo.scss';
import logo from '@/assets/images/logo.svg';

export default function Logo({ width = 24, height = 24 }) {
    return (
        <img src={logo} alt="Logo" className="logo" width={width} height={height}/>
    )
}