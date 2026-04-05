import React from 'react'

function SlideShowButton({inArtDetails, firstId, onToggle}) {

    const disabled = !inArtDetails && firstId == null
    const className = !inArtDetails ? "btn active" : "btn"
    const label = inArtDetails ? "STOP SLIDESHOW" : "START SLIDESHOW"

  return (
    <button
        type='button'
        onClick={onToggle}
        disabled={disabled}
        className={className}
        id='slideshow'>
            {label}        
    </button>
  )
}

export default SlideShowButton