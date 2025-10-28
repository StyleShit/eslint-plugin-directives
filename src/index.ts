import type { Linter } from '@typescript-eslint/utils/ts-eslint';

import { noDirectives } from './rules/no-directives';

declare global {
	// eslint-disable-next-line @typescript-eslint/no-namespace
	namespace NodeJS {
		interface ProcessEnv {
			PACKAGE_NAME: string;
			PACKAGE_VERSION: string;
		}
	}
}

const plugin = {
	meta: {
		name: process.env.PACKAGE_NAME,
		version: process.env.PACKAGE_VERSION,
	},
	rules: {
		'no-directives': noDirectives,
	},
} satisfies Linter.Plugin;

export = plugin;
