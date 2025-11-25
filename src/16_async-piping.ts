import { fetchPostsByUserId, fetchUserOnPage, type Post, type User } from "./15_async-utilities.ts";

export async function* fetchUsers(): AsyncIterable<User> {
	for (let page = 0; ; page++) {
		console.log(`웃 Fetching users from page ${page}`);

		const users = await fetchUserOnPage(page);

		if (!users.length) break;
		yield* users;
	}
}

export async function* fetchPosts(users: AsyncIterable<User>): AsyncIterable<Post> {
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
		console.log(`\tUser ${post.userId} posted: "${post.title}"`);
	}

	console.log();
	console.timeEnd("Example Usage Duration");
}

if (import.meta.main) await exampleUsage();
