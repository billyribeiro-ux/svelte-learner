export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["favicon.svg"]),
	mimeTypes: {".svg":"image/svg+xml"},
	_: {
		client: {start:"_app/immutable/entry/start.BmNlPYS3.js",app:"_app/immutable/entry/app.CFi7gNcc.js",imports:["_app/immutable/entry/start.BmNlPYS3.js","_app/immutable/chunks/DHeqcGCj.js","_app/immutable/chunks/tQIz_sM6.js","_app/immutable/chunks/C5Jr8H-U.js","_app/immutable/chunks/BUApaBEI.js","_app/immutable/chunks/g-NgIsjK.js","_app/immutable/chunks/fp7PF2eg.js","_app/immutable/entry/app.CFi7gNcc.js","_app/immutable/chunks/Dp1pzeXC.js","_app/immutable/chunks/tQIz_sM6.js","_app/immutable/chunks/GpQBZEHc.js","_app/immutable/chunks/Bu6OU92f.js","_app/immutable/chunks/fp7PF2eg.js","_app/immutable/chunks/B9b7ed5F.js","_app/immutable/chunks/C5Jr8H-U.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('../output/server/nodes/0.js')),
			__memo(() => import('../output/server/nodes/1.js')),
			__memo(() => import('../output/server/nodes/2.js')),
			__memo(() => import('../output/server/nodes/3.js')),
			__memo(() => import('../output/server/nodes/4.js')),
			__memo(() => import('../output/server/nodes/5.js')),
			__memo(() => import('../output/server/nodes/6.js')),
			__memo(() => import('../output/server/nodes/7.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			},
			{
				id: "/advanced1",
				pattern: /^\/advanced1\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 4 },
				endpoint: null
			},
			{
				id: "/advanced2",
				pattern: /^\/advanced2\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 5 },
				endpoint: null
			},
			{
				id: "/beginner",
				pattern: /^\/beginner\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 6 },
				endpoint: null
			},
			{
				id: "/intermediate",
				pattern: /^\/intermediate\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 7 },
				endpoint: null
			},
			{
				id: "/[phase]/module/[moduleId]/lesson/[slug]",
				pattern: /^\/([^/]+?)\/module\/([^/]+?)\/lesson\/([^/]+?)\/?$/,
				params: [{"name":"phase","optional":false,"rest":false,"chained":false},{"name":"moduleId","optional":false,"rest":false,"chained":false},{"name":"slug","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			}
		],
		prerendered_routes: new Set(["/robots.txt","/sitemap.xml"]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
