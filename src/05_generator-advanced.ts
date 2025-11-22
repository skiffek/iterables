// A generator can yield individually, use loops or
// other control structures, and delegate to other iterables.
export function* complexGenerator() {
	yield 0;

	for (let i = 1; i <= 3; i++) {
		yield i;
	}

	yield* [4, 5];
}

export function exampleUsage() {
	for (const value of complexGenerator()) {
		console.log(value); // 0, 1, 2, 3, 4, 5
	}
}

if (import.meta.main) exampleUsage();
