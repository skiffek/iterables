import pMap from "p-map";

import { generateIntegers } from "./04_generator";
import { asyncGenerateIntegers } from "./14_async-generator";

const array = Array.from({ length: 10 }, (_, i) => i); // [0, 1, 2, ..., 9]
const createIterable = () => generateIntegers(0, 10);
const createAsyncIterable = () => asyncGenerateIntegers(0, 10);

// Given a collection of items, how to map them asynchronously
// and get back the results as Promise<Array>?
export async function exampleUsage() {
	const mapper = async (value: number) => value;
	let mapped: Promise<number[]>;

	// Takes Array|Iterable, maps it to Promises, returns Promise<Array>.
	mapped = Promise.all(array.map(mapper));
	mapped = Promise.all(createIterable().map(mapper)); // Iterator has .map() starting Node v22.
	// mapped = Promise.all(createAsyncIterable().map(mapper)); // AsyncIterator does not have .map() yet - see https://github.com/tc39/proposal-async-iterator-helpers.

	// Takes Array|Iterable|AsyncIterable, maps it to Promises, returns Promise<Array>
	mapped = pMap(array, mapper, { concurrency: 2 });
	mapped = pMap(createIterable(), mapper, { concurrency: 2 });
	mapped = pMap(createAsyncIterable(), mapper, { concurrency: 2 });

	void mapped;
}

if (import.meta.main) await exampleUsage();
