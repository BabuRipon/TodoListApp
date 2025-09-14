import React from 'react';

import NavbarComponent from './NavbarComponent';
import InputComponent from './InputComponent';
import TodoLists from './TodoLists';

const HomePage = function () {
    return (
        <div
            className="min-h-screen w-full bg-gradient-to-r from-gray-600 to-sky-950"
        >
            <NavbarComponent />
            <InputComponent />
            <TodoLists />
        </div>
    )
}

export default HomePage;

// https://user-images.githubusercontent.com/61280281/99399723-0b3fa980-290c-11eb-8728-03d974be548d.png