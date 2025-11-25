import { pMapIterable } from "p-map";

import { generateIntegers } from "./04_generator";
import { asyncGenerateIntegers } from "./14_async-generator";

const array = Array.from({ length: 10 }, (_, i) => i); // [0, 1, 2, ..., 9]
const createIterable = () => generateIntegers(0, 10);
const createAsyncIterable = () => asyncGenerateIntegers(0, 10);

// Given a collection of items, how to map them asynchronously
// and get back the results as AsyncIterable?
export async function exampleUsage() {
	const mapper = async (value: number) => value;
	let mapped: AsyncIterable<number>;

	// Takes Array|Iterable|AsyncIterable, maps it to Promises, returns AsyncIterable
	mapped = (async function* () { for (const item of array) yield await mapper(item) })(); // biome-ignore format: just for show
	mapped = (async function* () { for (const item of createIterable()) yield await mapper(item) })(); // biome-ignore format: just for show
	mapped = (async function* () { for await (const item of createAsyncIterable()) yield await mapper(item) })(); // biome-ignore format: just for show

	// Takes Array|Iterable|AsyncIterable, maps it to Promises, return Promise<AsyncIterable>
	mapped = pMapIterable(array, mapper, { concurrency: 2 });
	mapped = pMapIterable(createIterable(), mapper, { concurrency: 2 });
	mapped = pMapIterable(createAsyncIterable(), mapper, { concurrency: 2 });

	void mapped;
}

if (import.meta.main) await exampleUsage();
