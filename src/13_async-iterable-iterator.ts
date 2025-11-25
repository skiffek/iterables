import { AsyncIntegerIterator } from "./11_async-iterator";

// An object is an AsyncIterableIterator<T> if it is both an AsyncIterator<T>
// and an AsyncIterable<T>.
// It can, but does not have to, implement the AsyncIterator<T>,
// AsyncIterable<T> or even AsyncIterableIterator<T> interface.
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
