/**
 * @see https://www.erlang.org/doc/apps/erts/erl_ext_dist.html
 */
export const Tags = {
	VERSION: 131,
	NEW_FLOAT: 70,
	SMALL_INTEGER: 97,
	INTEGER: 98,
	FLOAT: 99,
	ATOM: 100,
	SMALL_TUPLE: 104,
	LARGE_TUPLE: 105,
	NIL: 106,
	STRING: 107,
	LIST: 108,
	BINARY: 109,
	SMALL_BIG: 110,
	LARGE_BIG: 111,
	SMALL_ATOM: 115,
	MAP: 116,
	ATOM_UTF8: 118,
	SMALL_ATOM_UTF8: 119,
} as const;
