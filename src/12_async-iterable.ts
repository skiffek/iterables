import { AsyncIntegerIterator } from "./11_async-iterator";

// An object is an AsyncIterable<T> if it has a `[Symbol.asyncIterator]()`
// method that immediately returns an AsyncIterator<T>.
// It can, but does not have to, implement the AsyncIterable<T> interface.
export class AsyncRangeIterable implements AsyncIterable<number, undefined> {
	public constructor(
		private readonly from: number,
		private readonly to: number,
	) {}

	public [Symbol.asyncIterator](): AsyncIterator<number, undefined> {
		return new AsyncIntegerIterator(500, this.from, this.to);
	}
}

export async function exampleUsage() {
	const iterable = new AsyncRangeIterable(0, 3);

	for await (const value of iterable) {
		console.log(value); // 0, then 1, then 2
	}

	// This is not valid, because spread syntax does not support async iterables yet.
	// const [...numbers] = await iterable;
	// console.log(numbers); // [0, 1, 2]

	console.log(await Array.fromAsync(iterable)); // [0, 1, 2]
}

if (import.meta.main) await exampleUsage();
