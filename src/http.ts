import axios from "axios";

interface User {
  name: string;
  age: number;
}

async function fetchUsers(): Promise<User[]> {
  const response = await fetch("http://localhost:8000/api/users");
  const users = (await response.json()) as User[];
  return users;
}

interface Order {
  id: string;
  price: number;
  status: string;
}

async function fetchOrder(): Promise<Order[]> {
  const response = await axios.get<Order[]>("http://localhost:8000/api/users");
  return response.data;
}
