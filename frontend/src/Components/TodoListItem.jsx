import React from 'react';
import { TrashIcon, CheckIcon } from '@heroicons/react/24/solid';

const TodoListItem = ({todo, index}) => {
    console.log(todo);
    return (
        <div className='flex justify-between py-2 px-4 my-2 text-slate-400 w-2/5 bg-slate-900 rounded-3xl' key={index}>
            <div
                className={`basis-2/3 truncate overflow-hidden whitespace-nowrap min-w-0 ${todo.done && 'line-through'}`}
            >{todo.data}</div>
            <div className='flex'>
                <span className='inline-block px-4'>
                    <CheckIcon className='h-6 w-6 text-slate-400' />
                </span>
                <span className='display: inline-block'>
                    <TrashIcon className="h-6 w-6 text-slate-400" />
                </span>
            </div>
        </div>
    )
}
export default TodoListItem;