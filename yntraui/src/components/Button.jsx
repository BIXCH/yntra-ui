// src/components/Button.jsx

import React from 'react';

function Button({label, onClick}){
    return ( 
        <Button onClick={onClick} className="custom-button">
            {label}
        </Button>
    );

}

export default Button;
