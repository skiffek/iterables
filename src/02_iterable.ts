import { IntegerIterator } from "./01_iterator";

// An object is an Iterable<T> if it has a `[Symbol.iterator]()`
// method that returns an Iterator<T>.
// It can, but does not have to, implement the Iterable<T> interface.
export class RangeIterable implements Iterable<number, undefined> {
	public constructor(
		private readonly from: number,
		private readonly to: number,
	) {}

	public [Symbol.iterator](): Iterator<number, undefined> {
		return new IntegerIterator(this.from, this.to) as Iterator<number>;
	}
}

export function exampleUsage() {
	const iterable = new RangeIterable(0, 3);

	for (const value of iterable) {
		console.log(value); // 0, then 1, then 2
	}

	const [...numbers] = iterable;
	console.log(numbers); // [0, 1, 2]

	console.log(Array.from(iterable)); // [0, 1, 2]
}

if (import.meta.main) exampleUsage();
