// An object is an Iterator<T> if it has a `next()` method that returns an
// IteratorResult of form `{ done: true }` or `{ done: false, value: T }`.
// It can, but does not have to, implement the Iterable<T> interface.
export class IntegerIterator implements Iterator<number, undefined> {
	public constructor(
		private current = 0,
		private max = Number.POSITIVE_INFINITY,
	) {}

	public next(): IteratorResult<number, undefined> {
		if (this.current >= this.max) {
			return { done: true as const, value: undefined };
		} else {
			return { done: false as const, value: this.current++ };
		}
	}
}

export function exampleUsage() {
	const iterator = new IntegerIterator(0, 3);

	console.log(iterator.next()); // { done: false, value: 0 }
	console.log(iterator.next()); // { done: false, value: 1 }
	console.log(iterator.next()); // { done: false, value: 2 }
	console.log(iterator.next()); // { done: true }
}

if (import.meta.main) exampleUsage();
