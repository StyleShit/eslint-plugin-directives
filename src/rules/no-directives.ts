import { ESLintUtils, type TSESTree } from '@typescript-eslint/utils';

type MessageIds = 'noDirectives';
type Options = [
	{
		allowedDirectives: string[];
	},
];

export const noDirectives = ESLintUtils.RuleCreator.withoutDocs<
	Options,
	MessageIds
>({
	meta: {
		type: 'problem',
		docs: {
			description: 'Disallow the use of directives',
		},
		messages: {
			noDirectives: 'Using directives is not allowed.',
		},
		schema: [
			{
				type: 'object',
				properties: {
					allowedDirectives: {
						type: 'array',
						items: {
							type: 'string',
						},
						uniqueItems: true,
					},
				},
				additionalProperties: false,
			},
		],
	},

	defaultOptions: [
		{
			allowedDirectives: [],
		},
	],

	create(context, [{ allowedDirectives }]) {
		return {
			'ExpressionStatement[directive]'(
				node: TSESTree.ExpressionStatement & { directive: string },
			) {
				if (allowedDirectives.includes(node.directive)) {
					return;
				}

				context.report({
					node,
					messageId: 'noDirectives',
				});
			},
		};
	},
});
