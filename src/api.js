import axios from "axios";

const api = axios.create({
  baseURL: "https://pacaro-tarefas.netlify.app/api/luis-fites",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
