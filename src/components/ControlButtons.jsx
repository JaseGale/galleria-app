import React from 'react'
import back from '../imgs/shared/icon-back-button.svg'
import next  from '../imgs/shared/icon-next-button.svg';

function ControlButtons({onPrev, onNext, disablePrev, disableNext}) {
  return (
    <>
    <button 
        className={disablePrev ? 'disabled': 'back'} 
        onClick={onPrev}
        disabled={disablePrev}
        type='button'
        >
            <img src={back} alt="Imagen de Back" />
        </button>

    <button 
        className={disableNext ? 'disabled' : 'next'} 
        onClick={onNext}
        disabled={disableNext}
        type='button'
        
    >
        <img src={next} alt="Imagen de Next" />
    </button>
    </>
    
  )
}

export default ControlButtons