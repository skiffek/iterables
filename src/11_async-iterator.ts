import { setTimeout } from "node:timers/promises";

// An object is an AsyncIterator<T> if it has a `next()` method that returns a
// Promise for an IteratorResult of form `{ done: true }` or `{ done: false, value: T }`.
// It can, but does not have to, implement the AsyncIterable<T> interface.
export class AsyncIntegerIterator implements AsyncIterator<number, undefined> {
	public constructor(
		private readonly delayMs: number,
		private current = 0,
		private max = Number.POSITIVE_INFINITY,
	) {}

	public async next(): Promise<IteratorResult<number, undefined>> {
		await setTimeout(this.delayMs);

		if (this.current >= this.max) {
			return { done: true as const, value: undefined };
		} else {
			return { done: false as const, value: this.current++ };
		}
	}
}

export async function exampleUsage() {
	const iterator = new AsyncIntegerIterator(500, 0, 3);

	console.log(await iterator.next()); // { done: false, value: 0 }
	console.log(await iterator.next()); // { done: false, value: 1 }
	console.log(await iterator.next()); // { done: false, value: 2 }
	console.log(await iterator.next()); // { done: true }
}

if (import.meta.main) await exampleUsage();
