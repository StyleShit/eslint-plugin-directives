import { RuleTester } from '@typescript-eslint/rule-tester';

import { noDirectives } from '../no-directives';

const ruleTester = new RuleTester({
	languageOptions: {
		parserOptions: {
			ecmaFeatures: {
				jsx: true,
			},
		},
	},
});

ruleTester.run('no-directives', noDirectives, {
	valid: [
		'const a = 1;',

		'function Component() { return <div>Hello</div>; }',

		{
			options: [{ allowedDirectives: ['use strict'] }],
			code: '"use strict"; function test() { return 42; }',
		},
	],

	invalid: [
		{
			code: '"use strict"; function test() { return 42; }',
			errors: [
				{
					messageId: 'noDirectives',
					line: 1,
					column: 1,
					endLine: 1,
					endColumn: 14,
				},
			],
		},

		{
			code: '"use strict"; function test() { return 42; }',
			options: [{ allowedDirectives: ['use client'] }],
			errors: [
				{
					messageId: 'noDirectives',
					line: 1,
					column: 1,
					endLine: 1,
					endColumn: 14,
				},
			],
		},

		{
			name: 'use-client inside a React component',
			code: `
				function Component() {
					"use client";

					return <div>Hello</div>;
				}
			`,
			errors: [
				{
					messageId: 'noDirectives',
					line: 3,
					column: 6,
					endLine: 3,
					endColumn: 19,
				},
			],
		},
	],
});
