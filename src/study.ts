enum Status {
  Active = "Active",
  Paused = "Paused",
  Disabled = "Disabled",
  Deleted = "Deleted",
}

let status: Status = Status.Disabled;
console.log(status);

interface User {
  username: string;
  age: number;
  status: Status;
}

let user: User = {
  username: "Dave",
  age: 10,
  status: Status.Active,
};

interface Order {
  id: number;
  price: number;
  status: "Active" | "Processing" | "Canceled";
}

let order: Order = {
  id: 1,
  price: 100,
  status: "Active",
};
