const foo = /** @type {number} */ (1);

const bar = /** @type {number} */ (/** @type {number} */ (1));

call(/** @type {number} */ (foo));

call(foo, /** @type {number} */ (bar), /** @type {number} */ (foo));

const pair = [foo, /** @type {number} */ (bar)];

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

/** @type {HTMLElement} */ (element).focus();

/** @type {number} */ (foo);

const sum = /** @type {number} */ (foo) + bar;

const product = /** @type {number} */ (foo + bar) * bar;

const tagged = /** @type {string} */ (tag)`template`;

/** @type {number} */ (foo).bar = 1;

const arrow = () => /** @type {number} */ (foo);

const arrowWithParams = (foo, bar) => /** @type {number} */ (foo);
