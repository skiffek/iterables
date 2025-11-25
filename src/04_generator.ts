// A generator function is a special kind of function (denoted by the astersik)
// that yields multiple values over time.
// When called, the runtime returns a Generator object
// which implements the IterableIterator interfaces.
export function* generateIntegers(from = 0, to = Number.POSITIVE_INFINITY): Generator<number, void> {
	for (let current = from; current < to; current++) {
		yield current;
	}
}

export function exampleUsage() {
	const generator = generateIntegers(0, 3);
	console.log(generator.next()); // { done: false, value: 0 }
	console.log(generator.next()); // { done: false, value: 1 }
	console.log(generator.next()); // { done: false, value: 2 }
	console.log(generator.next()); // { done: true }

	for (const value of generateIntegers(0, 3)) {
		console.log(value); // 0, then 1, then 2
	}

	const numbers = Array.from(generateIntegers(0, 3));
	console.log(numbers); // [0, 1, 2]
}

if (import.meta.main) exampleUsage();
