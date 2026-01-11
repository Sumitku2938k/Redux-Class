import { useSelector } from "react-redux";
import AddForm from "./AddForm";
import { useDispatch } from "react-redux";
import { deleteTodo } from "../features/todo/todoSlice";
import { markAsDone } from "../features/todo/todoSlice";

export default function Todo(){
    const todos = useSelector((state) => state.todos);
    const dispatch = useDispatch();

    const deleteHandler = (id) => {
        dispatch(deleteTodo(id));
    }
    const markAsDoneHandler = (id) => {
        dispatch(markAsDone(id));
    }
    return (
        <>
            <AddForm />
            <h2>Todos List App</h2>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <span style={todo.isDone ? { textDecoration: "line-through" } : {}}>
                            {todo.task}
                        </span>
                        <button onClick={() => deleteHandler(todo.id)}>Delete</button>
                        <button onClick={() => markAsDoneHandler(todo.id)}>Mark As Done</button>
                    </li>
                ))}
            </ul>
        </>
    );
}
