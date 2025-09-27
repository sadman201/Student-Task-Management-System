import { useEffect, useState } from "react";
import Container from "./global/Container";
import axios from "axios";
import { Delete, FilePenLine, Trash } from "lucide-react";
import { Link } from "react-router";

const Todos = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const FetchTodos = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/todos"
        );

        setTodos(response?.data);
      } catch (error) {
        console.error(error);
      }
    };
    FetchTodos();
  }, []);

const handleDelete = (id) => {
   
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
  };

  return (
    <Container>
      <div className="card card-dash mt-7  ">
        <div className="grid grid-cols-1 mx-6 sm:grid-cols-2 md:grid-cols-3 gap-4 shadow:sm">
          {todos.slice(0,20).map((todos) => (
            <div className="card-body bg-gray-300 rounded-4xl" key={todos?.id}>
              <div >
                <h1 className=" font-bold text-2xl text-red-500 space-y-2">
                    Task:
                  {todos?.id}
                </h1>
                <h2 className="card-title">{todos?.title}</h2>
              </div>
              <h1 className="text-red-900 font-bold">{todos?.completed}</h1>
              
              <div className="card-actions justify-end space-x-2">
                <Link to="/completed"  className="btn btn-active btn-secondary rounded-full">completed</Link>
                <FilePenLine className="text-[#ad950d]" />
                <Trash  onClick={() => handleDelete(todos.id)}  className="text-red-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default Todos;
