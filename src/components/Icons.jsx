import React from "react";
import windIcon from "../assets/wind.png";
import humidityIconImg from "../assets/humidity.png";
import visibilityIconImg from "../assets/visibility.png";
import sunriseIconImg from "../assets/sunrise.png";
import sunsetIconImg from "../assets/sunset.png";

const Icon = ({src,alt, className}) => (
    <img src={src} alt={alt} className={`h-8 w-8 inline-block ${className}`}/>

)
export const WindIcon = () => <Icon src={windIcon} alt="Wind" className='animate-icon svg-hover'/>
export const HumidityIcon = () => <Icon src={humidityIconImg} alt="Wind" className='animate-icon svg-hover'/>
export const VisibilityIcon = () => <Icon src={visibilityIconImg} alt="Wind" className='animate-icon svg-hover'/>
export const SunriseIcon = () => <Icon src={sunriseIconImg} alt="Wind" className='animate-icon svg-hover'/>
export const SunsetIcon = () => <Icon src={sunsetIconImg} alt="Wind" className='animate-icon svg-hover'/>