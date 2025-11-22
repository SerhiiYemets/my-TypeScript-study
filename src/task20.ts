import axios from "axios";

interface Post {
  body: string;
  id: number;
  title: string;
  userId: number;
}

const fetchPosts = async (): Promise<Post[]> => {
  const response = await axios.get<Post[]>(
    "https://jsonplaceholder.typicode.com/posts",
  );
  return response.data;
};

const logThreePosts = async (): Promise<void> => {
  const posts = await fetchPosts();
  const firstThree = posts.slice(0, 3);

  firstThree.forEach((post) => {
    console.log("Title:", post.title);
    console.log("Body:", post.body);
  });
};

fetchPosts().then((posts) => console.log(posts));
