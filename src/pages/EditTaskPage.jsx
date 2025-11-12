import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "../components/Button";
import { TextField } from "../components/TextField";
import { ErrorText } from "../components/ErrorText";
import { Select } from "../components/Select";
import { Card } from "../components/Card";
import toast from "react-simple-toasts";

const initialTask = {
  title: "",
  description: "",
  step: "",
};

export function EditTaskPage() {
  const navigate = useNavigate();
  const params = useParams();
  const id = params.id; // Esse é o id da tarefa que você quer editar!

  useEffect(() => {
    // Lógica para buscar a tarefa da API aqui
  }, [id]);

  return <div>EditTaskPage</div>;
}
