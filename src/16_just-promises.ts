import { fetchPostsByUserId, fetchUserOnPage, type Post, type User } from "./15_async-piping";

export async function fetchUsers() {
	const byPage = [];
	for (let page = 0; ; page++) {
		console.log(`웃 Fetching users from page ${page}`);

		const users = await fetchUserOnPage(page);

		if (!users.length) break;
		byPage.push(users);
	}

	return byPage.flat() as Iterable<User>;
}

export async function fetchPosts(users: Iterable<User>) {
	const postsByUser = [];
	for (const user of users) {
		console.log(`🖂  Fetching posts for user ${user.id}`);

		const posts = await fetchPostsByUserId(user.id);
		postsByUser.push(posts);
	}

	return postsByUser.flat() as Iterable<Post>;
}

export async function exampleUsage() {
	console.time("Example Usage Duration");

	const userIter = await fetchUsers();
	const postIter = await fetchPosts(userIter);

	for (const post of postIter) {
		console.log("\t" + `User ${post.userId} posted: "${post.title}"`);
	}

	console.log();
	console.timeEnd("Example Usage Duration");
}

if (import.meta.main) await exampleUsage();
