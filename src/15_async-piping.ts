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

export async function* fetchUsers() {
	for (let page = 0; ; page++) {
		console.log(`웃 Fetching users from page ${page}`);

		const users = await fetchUserOnPage(page);

		if (!users.length) break;
		yield* users;
	}
}

export async function* fetchPosts(users: AsyncIterable<User>) {
	for await (const user of users) {
		console.log(`🖂  Fetching posts for user ${user.id}`);

		const posts = await fetchPostsByUserId(user.id);
		yield* posts;
	}
}

export async function exampleUsage() {
	console.time("Example Usage Duration");

	const userIter = fetchUsers();
	const postIter = fetchPosts(userIter);

	for await (const post of postIter) {
		console.log("\t" + `User ${post.userId} posted: "${post.title}"`);
	}

	console.log();
	console.timeEnd("Example Usage Duration");
}

if (import.meta.main) await exampleUsage();
