import React from 'react'
import Box from './Box'
import { createPortal } from 'react-dom'

function ImageModal({isOpen, onClose, image, title}) {
    if (!isOpen) return null 

  return createPortal(
    <Box className="modal-overlay" onClick={onClose}>
        <Box 
            className="modal-content"
            onClick={(e) => e.stopPropagation()} 
        >
            <button 
                type='button'
                className='modal-close'
                onClick={onClose}>
                    CLOSE
                </button>

            <img src={image} alt={title} className='modal-image'/>    
        </Box>
    </Box>,
    document.body
  )
}

export default ImageModal