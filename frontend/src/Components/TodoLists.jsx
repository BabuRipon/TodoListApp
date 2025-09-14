import React, { useContext } from 'react'

import TodoListItem from './TodoListItem';
import { TodoListContext } from '../context/TodoListContext';

const TodoLists = function () {
    const { todos } = useContext(TodoListContext)

    return (
        <div className='flex flex-col justify-center items-center w-full'>
            <div className='text-slate-400 my-2'>11/11/2025, 7:39:46 PM</div>
            {
                todos.map((todo, index)=>(
                <TodoListItem todo={todo} index={index}/>
                ))
            }
        </div>
    )
}

export default TodoLists;

