import { setTimeout } from "node:timers/promises";

// An async generator is an async function* that yields multiple values over time.
// It automatically implements both the AsyncIterable and AsyncIterator interfaces.
export async function* asyncGenerateIntegers(
	delayMs: number,
	from = 0,
	to = Number.POSITIVE_INFINITY,
): AsyncGenerator<number, void> {
	for (let current = from; current < to; current++) {
		await setTimeout(delayMs);
		yield current;
	}
}

export async function exampleUsage() {
	const generator = asyncGenerateIntegers(500, 0, 3);
	console.log(await generator.next()); // { done: false, value: 0 }
	console.log(await generator.next()); // { done: false, value: 1 }
	console.log(await generator.next()); // { done: false, value: 2 }
	console.log(await generator.next()); // { done: true }

	for await (const value of asyncGenerateIntegers(500, 0, 3)) {
		console.log(value); // 0, then 1, then 2
	}

	const numbers = await Array.fromAsync(asyncGenerateIntegers(500, 0, 3));
	console.log(numbers); // [0, 1, 2]
}

if (import.meta.main) await exampleUsage();
