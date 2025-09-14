import React, { useContext, useState } from 'react';
import { TodoListContext } from '../context/TodoListContext';

const InputComponent = function () {
    const [todo, setTodo] = useState('');

    const {setTodos} = useContext(TodoListContext);

    const saveTodo = (e) => {
        e.preventDefault();
        setTodos(todos => [...todos,{
            data: todo,
            done: false
        }]);
        setTodo('');
    }

    return (
        <div
            className='flex flex-col justify-center items-center min-w-full h-60'
        >
            <div
                className='text-white text-6xl py-7 font-thin'
            >Just do it</div>
            <div>
                <input type='text' placeholder='Add a task' className='bg-black px-2 py-1 text-white w-96 focus: outline-none focus: ring-0 focus: border-transparent rounded-l-[10px] '
                value={todo}
                onChange={(e)=>setTodo(e.target.value)}
                />
                <button
                    className='bg-white text-black px-2 py-1 border border-solid rounded-r-[10px]'
                    onClick={saveTodo}
                >I Got This!</button>
            </div>
        </div>
    )
}

export default InputComponent;