import { IntegerIterator } from "./01_iterator";

// An object is an IterableIterator<T> when it is both an Iterator<T>
// and an Iterable<T> (i.e., it has a `[Symbol.iterator]()` method that returns itself).
export class IntegerIterableInterator
	extends IntegerIterator
	implements IterableIterator<number, undefined>
{
	public [Symbol.iterator](): IterableIterator<number, undefined> {
		return this;
	}
}

export function exampleUsage() {
	const iterableIterator = new IntegerIterableInterator(0, 3);

	const { value: zero } = iterableIterator.next();
	console.log(zero); // 0

	for (const value of iterableIterator) {
		console.log(value); // 1, then 2
	}
}

if (import.meta.main) exampleUsage();
