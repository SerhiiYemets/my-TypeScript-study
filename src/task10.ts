const users = ["alice", "bob", "charlie"];

type User = {
  id: number;
  name: string;
};
const toUserObjects = (userNames: string[]): User[] => {
  return userNames.map((name, index) => ({
    id: index + 1,
    name: name,
  }));
};

const usersList = toUserObjects(users);
console.log(usersList);
