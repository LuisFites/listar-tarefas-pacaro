import { Link } from "react-router-dom";
import { useEffect } from "react";
import { Card } from "../components/Card";
import { LinkButton } from "../components/LinkButton";
import { Button } from "../components/Button";
import toast from "react-simple-toasts";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const initialTasks = [];

export function HomePage() {
  useEffect(() => {
    // Lógica para buscar a tarefas da API aqui
  }, []);

  // Um dica!
  //const todo = tasks.filter((task) => task.step === "Para fazer");
  //const doing = tasks.filter((task) => task.step === "Em andamento");
  //const done = tasks.filter((task) => task.step === "Pronto");

  // Talvez ajude!
  /*
  <LinkButton
    to={`/editar-tarefa/${task.id}`}
    className="py-1 px-3 text-sm"
  >
    Editar
  </LinkButton>
  */

  return <div>HomePage</div>;
}
