const foo = /** @type {number} */ (1);

const bar = /** @type {number} */ (/** @type {number} */ (1));

call(/** @type {number} */ (foo));

const arr = [/** @type {number} */ (foo)];

const obj = { key: /** @type {number} */ (foo) };

if (/** @type {boolean} */ (foo)) {
	throw /** @type {Error} */ (bar);
}

switch (/** @type {number} */ (foo)) {
	case /** @type {number} */ (bar):
		break;
}

const template = `${/** @type {string} */ (foo)}`;

const member = /** @type {{ a: number }} */ (obj).a;
