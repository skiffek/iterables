import { AsyncIntegerIterator } from "./11_async-iterator";

// An object is an AsyncIterableIterator<T> when it is both an AsyncIterator<T>
// and an AsyncIterable<T> (i.e., it has a `[Symbol.iterator]()` method that returns itself).
export class AsyncIntegerIterableInterator
	extends AsyncIntegerIterator
	implements AsyncIterableIterator<number, undefined>
{
	public [Symbol.asyncIterator](): AsyncIterableIterator<number, undefined> {
		return this;
	}
}

export async function exampleUsage() {
	const iterableIterator = new AsyncIntegerIterableInterator(500, 0, 3);

	const { value: zero } = await iterableIterator.next();
	console.log(zero); // 0

	for await (const value of iterableIterator) {
		console.log(value); // 1, then 2
	}
}

if (import.meta.main) await exampleUsage();
