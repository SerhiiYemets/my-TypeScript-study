import "./style.css";

// interface User {
//   id: number;
//   name: string;
// }

// const getUserNames = (user: User[]):
//   string[] => {
//   return user.map((user) => user.name);
// };

// const userList: User[] = [
//   { id: 1, name: 'Alise' },
//   { id: 2, name: 'Bob' },
//   { id: 3, name: 'Charlie' }
// ];

// const names = getUserNames(userList);
// console.log(names);

// // Task 1

// const name: string = "Alice";
// const age: number = 30;
// const isOnline: boolean = true;

// console.log(`Name: ${name}`);
// console.log(`Age: ${age}`);
// console.log(`Online: ${isOnline}`);

// // Task 2

// interface Product {
//   readonly id: number;
//   title: string;
//   description?: string;
// }

// const product: Product = {
//   id: 1,
//   title: "Tablet",
//   description: "Compact and fast",
// };

// console.log(`Product: ${JSON.stringify(product)}`);

// // Task 3

// const usernames: string[] = ["alice", "bob", "charlie"];

// const ratings: number[] = [4.5, 3.8, 5];

// interface Product {
//   id: number;
//   title: string;
// }

// const products: Product[] = [
//   { id: 1, title: "Phone" },
//   { id: 2, title: "laptop" },
// ];

// console.log(`Usernames: ${JSON.stringify(usernames)}`);
// console.log(`Ratings: ${JSON.stringify(ratings)}`);
// console.log(`Products: ${JSON.stringify(products)}`);

// // Task 4

// type PrintUserInfo = (name: string, age: number, email?: string) => void;

// const printUserInfo: PrintUserInfo = (name, age, email) => {
//   console.log("Name:", name);
//   console.log("Age:", age);
//   if (email) {
//     console.log("Email:", email);
//   }
// }

// printUserInfo("Alice", 30);
// printUserInfo("Bob", 25, "bob@mail.com");

// Task 5

// type Status = "loading" | "success" | "error";

// const logStatus = (status: Status): void => {
//   if (status === "loading") {
//     console.log("Loading...");
//   } else if (status === "success") {
//     console.log("Success!");
//   } else if (status === "error") {
//     console.log("Something went wrong");
//   }
// }

// logStatus("loading");

// Task 6

// function getFirstElement <T> (arr: T[]): T {
//   return arr[0];
// }

// getFirstElement<number>([1, 2, 3]);           // 1
// getFirstElement<string>(["a", "b", "c"]);     // "a"
// getFirstElement<boolean>([true, false, true]); // true

// Task 7

// const getMessage = (): Promise<string> => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Hello from TS");
//     }, 1000);
//   });
// }

// getMessage().then(result => console.log(result));

// Task 8

// import axios from "axios";

// interface Post {
//   id: number;
//   title: string;
//   body: string;
// }

// const fetchPosts = async (): Promise<Post[]> => {
//   const response = await axios.get<Post[]>(
//     'https://jsonplaceholder.typicode.com/posts'
//   );
//   return response.data;
// }

// fetchPosts().then((posts) => {
//   console.log(posts[0].title);
// });
