interface Order {
  id: number;
  price: number;
  status: string;
}

interface OrderRespons {
  items: Order[];
  totalCount: number;
}

interface Client {
  id: number;
  username: string;
  age: number;
}

interface ClientResponse {
  item: Client[];
  meta: {
    totalCount: number;
  };
}

interface APIResponse<T> {
  items: T[];
  meta: {
    totalCount: number;
  };
}

let clientResponse: APIResponse<Client> = {
  items: [{ id: 1, username: "Dave", age: 10 }],
  meta: {
    totalCount: 1,
  },
};

let orderResponse: APIResponse<Order> = {
  items: [{ id: 1, price: 100, status: "Active" }],
  meta: {
    totalCount: 1,
  },
};

function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

let res1 = getFirstElement<number>([1, 2, 3, 4]); // 1
let res2 = getFirstElement<string>(["a", "b", "c", "d"]); // "a"
let res3 = getFirstElement<{ id: number }>([{ id: 1 }, { id: 2 }, { id: 3 }]); // { id: 1 }
