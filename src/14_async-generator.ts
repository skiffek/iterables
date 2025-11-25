import { setTimeout } from "node:timers/promises";

// An async generator function is a special kind of async function (denoted by the astersik)
// that yields multiple values over time.
// When called, the runtime returns an AsyncGenerator object
// which implements the AsyncIterableIterator interfaces.
export async function* asyncGenerateIntegers(from = 0, to = Number.POSITIVE_INFINITY): AsyncGenerator<number, void> {
	for (let current = from; current < to; current++) {
		await setTimeout(500);
		yield current;
	}
}

export async function exampleUsage() {
	const generator = asyncGenerateIntegers(0, 3);
	console.log(await generator.next()); // { done: false, value: 0 }
	console.log(await generator.next()); // { done: false, value: 1 }
	console.log(await generator.next()); // { done: false, value: 2 }
	console.log(await generator.next()); // { done: true }

	for await (const value of asyncGenerateIntegers(0, 3)) {
		console.log(value); // 0, then 1, then 2
	}

	const numbers = await Array.fromAsync(asyncGenerateIntegers(0, 3));
	console.log(numbers); // [0, 1, 2]
}

if (import.meta.main) await exampleUsage();
