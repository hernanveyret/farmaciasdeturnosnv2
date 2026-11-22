import React, { useState, useEffect } from 'react';
import './errorgeo.css';
import { MdOutlineLocationOff } from "react-icons/md";
import { IoMdClose } from "react-icons/io";
const ErrorGeo = ({ setIsErrorGeo }) => {

  return (
    <div
      className='contenedorerrorGeo'
    >
      <button
        type='button'
        onClick={() => { setIsErrorGeo(false)}}
      >
        <IoMdClose size="22" color="white" />
      </button>
      <span
        className='titulo-errorGeo'
      >
        <MdOutlineLocationOff size={20} color="white" />
        <h3>No podes habilitar tu geolocalización</h3>
      </span>

      <div>
        <p>
          Para habilitar la geolocalización, necesitás modificar los permisos de ubicación de este sitio desde la configuración de tu navegador.
        </p>
      </div>

    </div>
  )
};
export default ErrorGeo;