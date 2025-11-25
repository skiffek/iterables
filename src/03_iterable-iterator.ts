import { IntegerIterator } from "./01_iterator";

// An object is an IterableIterator<T> if it is both an Iterator<T>
// and an Iterable<T>.
// It can, but does not have to, implement the Iterator<T>,
// Iterable<T> or even IterableIterator<T> interface.
export class IntegerIterableInterator extends IntegerIterator implements IterableIterator<number, undefined> {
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
