import { useState, createContext } from "react";

export const TodoListContext = createContext();

export const TodoListsProvider = ({ children  }) => {
    const [todos, setTodos] = useState([]);

    return (
        <TodoListContext.Provider value={{todos, setTodos}}>
            {children}
        </TodoListContext.Provider>
    )
}
