import { generateIntegers } from "./04_generator";

export function* toStrings(input: Iterable<number>) {
	for (const value of input) yield value.toString();
}

export function* staticStrings() {
	yield* ["110", "111"];
}

export function* afterAnother(iterables: Iterable<string>[]) {
	for (const iterable of iterables) yield* iterable;
}

export function* onlyOnes(input: Iterable<string>) {
	for (const string of input) {
		if (string.match(/^1*$/)) yield string;
	}
}

export function exampleUsage() {
	const numberIter = generateIntegers(0, 2); // 0, 1
	const stringifiedIter = toStrings(numberIter); // "0", "1"

	const combinedIter = afterAnother([stringifiedIter, ["10", "11"], staticStrings()]); // "0", "1", "10", "11", "110", "111"
	const filteredIter = onlyOnes(combinedIter); // "1", "11", "111"

	console.log(Array.from(filteredIter)); // ["1", "11", "111"]
}

if (import.meta.main) exampleUsage();
