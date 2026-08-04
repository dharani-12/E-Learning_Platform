import React from 'react'

function Loader({

    message = "Loading...",

    fullscreen = false

}) {

    const containerClass = fullscreen
        ? "d-flex flex-column justify-content-center align-items-center vh-100"
        : "d-flex flex-column justify-content-center align-items-center py-5";

    return (

        <div className={containerClass}>

            <div
                className="spinner-border text-primary"
                role="status"
            >

                <span className="visually-hidden">

                    Loading...

                </span>

            </div>

            <p className="mt-3 mb-0 text-muted">

                {message}

            </p>

        </div>

    );

}

export default Loader;