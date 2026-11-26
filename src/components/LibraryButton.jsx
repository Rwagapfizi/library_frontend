import React from 'react'

// function LibraryButton({buttonLabel, buttonAction}) {
function LibraryButton(deez) {
    return (
        <div>
            <button onClick={deez.buttonAction}>{deez.buttonLabel}</button>
        </div>
    )
}

export default LibraryButton
