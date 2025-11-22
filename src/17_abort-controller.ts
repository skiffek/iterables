export function* generator(to: number, signal: AbortSignal = new AbortController().signal) {
	for (let i = 0; i < to; i++) {
		signal.throwIfAborted();
		yield i;
	}
}

export async function* asyncGenerator(to: number, signal: AbortSignal = new AbortController().signal) {
	for (let i = 0; i < to; i++) {
		signal.throwIfAborted();
		yield Promise.resolve(i);
	}
}

export async function exampleUsage() {
	try {
		const controller1 = new AbortController();
		for (const value of generator(10, controller1.signal)) {
			console.log(value);
			if (value >= 3) controller1.abort();
		}
	} catch {
		console.error("Synchronous generator aborted");
	}

	try {
		const controller1 = new AbortController();
		for await (const value of asyncGenerator(10, controller1.signal)) {
			console.log(value);
			if (value >= 3) controller1.abort();
		}
	} catch {
		console.error("Asynchronous generator aborted");
	}
}

if (import.meta.main) await exampleUsage();
