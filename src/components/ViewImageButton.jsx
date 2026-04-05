import React from 'react'
import view from '../imgs/shared/icon-view-image.svg'

function ViewImageButton({ onClick }) {

  return (
    <>
        <button type='button' id='view-image-btn' onClick={onClick}><img src={view} alt="Imagen de Expandir Imagen de Obra" />VIEW IMAGE</button>
    </>

  )
}

export default ViewImageButton