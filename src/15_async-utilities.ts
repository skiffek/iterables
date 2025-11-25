export type User = { id: number };
export type Post = { title: string; userId: number };

const baseURL = "https://dummyjson.com/";

export async function fetchUserOnPage(page = 0, limit = 10): Promise<User[]> {
	const url = new URL(`/users?limit=${limit}&skip=${page * limit}&select=id`, baseURL);
	const response = await fetch(url);
	const data = await response.json().then((res) => res as { users: User[] });

	return data.users;
}

export async function fetchPostsByUserId(userId: number): Promise<Post[]> {
	const url = new URL(`/users/${userId}/posts?select=title,userId`, baseURL);
	const response = await fetch(url);
	const data = await response.json().then((res) => res as { posts: Post[] });

	return data.posts as Post[];
}
