import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import './icon.scss';

const availableIcons = import.meta.glob('../../assets/images/*.svg', { query: '?react' });

export default function Icon({ name, size = 24, color = 'currentColor', className }) {
  const [SvgIcon, setSvgIcon] = useState(null);

  useEffect(() => {
    const path = `../../assets/images/${name}.svg`;
    if (availableIcons[path]) {
      availableIcons[path]().then((mod) => setSvgIcon(() => mod.default));
    }
  }, [name]);

  if (!SvgIcon) return null;
  return <SvgIcon 
    width={size}
    height={size}
    className={`icon ${className}`}
    fill={color}
    stroke={color}
    //color={color}
  />;  
}

Icon.propTypes = {
    name: PropTypes.string.isRequired, // ex: 'check'
    alt: PropTypes.string,
    size: PropTypes.number,
}