# Changelog

## [2.4.3](https://github.com/Kohulan/WhichMovieToWatch/compare/v2.4.2...v2.4.3) (2026-12-01)


### Bug Fixes

* **deps:** update react-router to 7.18.7 (GHSA-mjj8-rxh9-q8f5) ([83be640](https://github.com/Kohulan/WhichMovieToWatch/commit/83be640a530436a91b43da58bec56cfb4d09ec53))
* **deps:** update react-router to 7.18.7 (GHSA-mjj8-rxh9-q8f5) ([9d53136](https://github.com/Kohulan/WhichMovieToWatch/commit/9d53136a4faa136949ae8a6d7de416efe54bfd5b))
* **deps:** update react-router to 7.18.7 (GHSA-mjj8-rxh9-q8f5) ([ff4eed2](https://github.com/Kohulan/WhichMovieToWatch/commit/ff4eed2cb0fc1aedaa76b7103417982dd4915f96))
* **prerender:** hide the static SEO text until React mounts ([9dbe3ca](https://github.com/Kohulan/WhichMovieToWatch/commit/9dbe3ca4aa229ad74065164a27098563f78de5e9))
* **prerender:** hide the static SEO text until React mounts ([277836f](https://github.com/Kohulan/WhichMovieToWatch/commit/277836f871d1ca55480945a8850e9ecb8cf97aa4))
* **prerender:** hide the static SEO text until React mounts ([b0ddcf1](https://github.com/Kohulan/WhichMovieToWatch/commit/b0ddcf1b12913fe1673e6f74e186f4fbb593057c))

## [2.4.2](https://github.com/Kohulan/WhichMovieToWatch/compare/v2.4.1...v2.4.2) (2026-11-30)


### Bug Fixes

* **release:** keep package, lockfile and citation versions in sync ([0e99c37](https://github.com/Kohulan/WhichMovieToWatch/commit/0e99c37a0c1bf54849d2a9e492111ff448770c23))

## [2.4.1](https://github.com/Kohulan/WhichMovieToWatch/compare/v2.4.0...v2.4.1) (2026-10-22)


### Bug Fixes

* **deps:** patch Dependabot security alerts ([1fb5ff9](https://github.com/Kohulan/WhichMovieToWatch/commit/1fb5ff957fae77dc1b747e0db2961d27ff57f34e))

## [2.4.0](https://github.com/Kohulan/WhichMovieToWatch/compare/v2.3.1...v2.4.0) (2026-08-13)


### Features

* enhance UI aesthetics, align browse toolbar, replace smileys with lucide icons, and harden security headers ([792c630](https://github.com/Kohulan/WhichMovieToWatch/commit/792c6304e2928ba9cc00b1bed7323b158ed1fd05))
* **seo:** /movie/:slug route with slug-aware deep links; dev-gate showcase ([8503744](https://github.com/Kohulan/WhichMovieToWatch/commit/850374457c0f5ebd71b63441cef6fdef1e289a58))
* **seo:** build-time TMDB fetcher with fail-soft snapshot ([ce8d63f](https://github.com/Kohulan/WhichMovieToWatch/commit/ce8d63fd54105c7b7c48ef3c1e4d726ec77e0249))
* **seo:** content config for 35 SEO routes + typed accessor ([4ebeb6f](https://github.com/Kohulan/WhichMovieToWatch/commit/4ebeb6f18eb5451a090c94dc7f6dbc0408aee39a))
* **seo:** crawlable link graph - Link navigation + SiteFooter hub links ([d025758](https://github.com/Kohulan/WhichMovieToWatch/commit/d025758ae97d247506dd33e7745d01bf33ceee71))
* **seo:** migrate to createBrowserRouter with legacy-hash redirect + GH Pages 404 fallback ([add80c4](https://github.com/Kohulan/WhichMovieToWatch/commit/add80c469d6e99136fea21a20d5391dc3c019eb2))
* **seo:** prerender HTML transform + static body renderers ([9710391](https://github.com/Kohulan/WhichMovieToWatch/commit/9710391128013b0629ae87952c360e4f6308b9d1))
* **seo:** prerender orchestrator — 35 hub pages, 250 movie pages, sitemap, robots ([73885e4](https://github.com/Kohulan/WhichMovieToWatch/commit/73885e473bcf293f0d63ed04b05313dc84483cc7))
* **seo:** Seo component, shared JSON-LD builders, per-route meta on all pages ([50df0ac](https://github.com/Kohulan/WhichMovieToWatch/commit/50df0ac0de1b770182f346855b42c4dfe7b0010c))
* **seo:** shared movie slug module + node:test harness ([2fde59e](https://github.com/Kohulan/WhichMovieToWatch/commit/2fde59e8950c0baac6c4b27c30593a97da2942f1))
* **seo:** sitemap and robots builders ([cb59669](https://github.com/Kohulan/WhichMovieToWatch/commit/cb59669e90b34ece3ddf9669f7cfb799bd4dc45c))
* **seo:** tonight/genre/provider hub pages with ItemList JSON-LD ([56fa135](https://github.com/Kohulan/WhichMovieToWatch/commit/56fa13589955bacbb7f3cc19ddd9b16c430a064f))


### Bug Fixes

* **browse:** reset scroll on launcher/results swap ([1651dd2](https://github.com/Kohulan/WhichMovieToWatch/commit/1651dd281b0f77ef3a0163372142d9462d0954e9))
* **deps:** bump dependencies to patch Dependabot security advisories ([6411ae5](https://github.com/Kohulan/WhichMovieToWatch/commit/6411ae51504cad9b0e39b0e2c4027059767bfe94))
* **pwa:** auto-activate service worker updates - no more force-refresh ([206fa33](https://github.com/Kohulan/WhichMovieToWatch/commit/206fa3381a215e99d076dde63dab6b9bf11699b1))
* **pwa:** boot watchdog auto-recovers from any broken service-worker state ([c2c444d](https://github.com/Kohulan/WhichMovieToWatch/commit/c2c444dd020d41a649826ccdf612825135d56b12))
* **pwa:** NetworkFirst navigations with offline fallback for multi-page prerendered site ([7aad0b7](https://github.com/Kohulan/WhichMovieToWatch/commit/7aad0b75e8a208c272e74bc953914c14bc2c98b0))
* **seo:** address all nine code-review findings ([789a267](https://github.com/Kohulan/WhichMovieToWatch/commit/789a267f9eaa64b9f9017498093aa9be861a43d1))
* **seo:** canonical share URLs, unfreeze SW precache of index.html, real-build smoke test ([5557ab4](https://github.com/Kohulan/WhichMovieToWatch/commit/5557ab44e75b7b8531c5e1b16180ca487478a2e5))
* **seo:** de-template genre/provider intros ([fc30827](https://github.com/Kohulan/WhichMovieToWatch/commit/fc30827e588ffabe7b4548fc88b20ce83434e2e4))
* **seo:** escape $-patterns in HTML replacements; escape poster src ([b7d1ee6](https://github.com/Kohulan/WhichMovieToWatch/commit/b7d1ee6dffbe596ec769d01d29b100433b8defbb))
* **seo:** keep canonical /movie URLs stable; restore unconditional discover mount ([b457d81](https://github.com/Kohulan/WhichMovieToWatch/commit/b457d817f4bb50ef97bc405811707e17a987bed1))
* **seo:** strip .html suffix on boot so literal prerendered URLs hydrate correctly ([4c50e76](https://github.com/Kohulan/WhichMovieToWatch/commit/4c50e768503aca971be8a1c6dd490a3b41712ae6))
* **seo:** unpin canonical movie page on similar-click and settings-save ([2eedcf2](https://github.com/Kohulan/WhichMovieToWatch/commit/2eedcf21e7e797e96c6010089551cc5d02a3295b))
* **ui:** let bento tile clicks reach the Link through the hover overlay ([7ef8c7d](https://github.com/Kohulan/WhichMovieToWatch/commit/7ef8c7dc168cc15e067255f08890b25965973061))
* **ux,a11y,perf:** resolve impeccable critique + audit findings ([007fa56](https://github.com/Kohulan/WhichMovieToWatch/commit/007fa5667641b4f6635f6e6f861b2247d616d671))


### Performance Improvements

* **assets,pwa:** shrink logo 92%, preload latin font, fix precache waste ([ebce969](https://github.com/Kohulan/WhichMovieToWatch/commit/ebce969ca39f4bf639c28c6119831409fe5ca777))
* **browse:** de-blur movie cards, single-row toolbar, launcher hierarchy ([76cce27](https://github.com/Kohulan/WhichMovieToWatch/commit/76cce27eee3a160dbc167d88e4b8a36a0aca2883))
* **bundle:** halve the eager index chunk via SEO split + lazy overlays ([9a20dfa](https://github.com/Kohulan/WhichMovieToWatch/commit/9a20dfa7da3451c16dbba5b5fe8dff3396b3c23a))
* **data:** dedupe fetches, cache discover-search, contain cache errors, debounce sliders ([edaa8bf](https://github.com/Kohulan/WhichMovieToWatch/commit/edaa8bffe86e3d34bee8513890a41fcbb87d7b7d))
* **data:** one providers cache entry per movie, region picked on read ([a13c02e](https://github.com/Kohulan/WhichMovieToWatch/commit/a13c02e8371604993ba783c52491174f7c2b4784))
* **react:** memoize static computations, fix listener leak and stale-fetch race ([6a64ee6](https://github.com/Kohulan/WhichMovieToWatch/commit/6a64ee639b47498525ebf6dd3c2a3a7e14ef973d))
* **seo:** splash once per session, idle-deferred Spline, preconnects, slim splash logo ([37ac591](https://github.com/Kohulan/WhichMovieToWatch/commit/37ac59104d6e2f1704381817de59d15ffbac14fe))

## [2.3.1](https://github.com/Kohulan/WhichMovieToWatch/compare/v2.3.0...v2.3.1) (2026-06-17)


### Bug Fixes

* **deps:** resolve Dependabot alerts (react-router XSS/RCE/DoS, esbuild) ([6938aa3](https://github.com/Kohulan/WhichMovieToWatch/commit/6938aa3e19436b67f4d98bfea011a9e22a9d2726))

## [2.3.0](https://github.com/Kohulan/WhichMovieToWatch/compare/v2.2.0...v2.3.0) (2026-05-10)


### Features

* **browse:** card→chip morph, section stagger, scroll elevation, cinematic copy ([1e63d1f](https://github.com/Kohulan/WhichMovieToWatch/commit/1e63d1f13fb612552c7a5792ee010678bc4f0a70))
* **browse:** morph poster from grid into discover hero on tap ([f856c15](https://github.com/Kohulan/WhichMovieToWatch/commit/f856c153eaa9774bc36ce21e7403f0452feee6ba))
* **browse:** two-state layout — provider launcher + chip toolbar ([07f2eec](https://github.com/Kohulan/WhichMovieToWatch/commit/07f2eec5a523899713cd4747a3f3f3723686fd12))


### Bug Fixes

* **browse:** surface Disney+ and other majors in the launcher ([a7ef070](https://github.com/Kohulan/WhichMovieToWatch/commit/a7ef070573d8c0f382852530974ca4f9e53dec52))

## [2.2.0](https://github.com/Kohulan/WhichMovieToWatch/compare/v2.1.0...v2.2.0) (2026-05-09)


### Features

* **delight:** time-aware tagline, milestone toasts, console egg, more quotes ([4ad1f71](https://github.com/Kohulan/WhichMovieToWatch/commit/4ad1f71e102834b6e23b8f6da87b47ac619f91dc))


### Bug Fixes

* **a11y, responsive:** 44px touch targets; 100dvh for mobile address bar ([2684301](https://github.com/Kohulan/WhichMovieToWatch/commit/2684301ee3906e33c2e681bf76989b9adeb7bae6))
* **a11y, theming:** focus traps in modals; define phantom tokens ([2228dec](https://github.com/Kohulan/WhichMovieToWatch/commit/2228decbcc3d12676d3640e0fe96a8ce16823e9b))
* **deps:** patch 12 Dependabot vulnerabilities via npm audit fix ([b9cc5e3](https://github.com/Kohulan/WhichMovieToWatch/commit/b9cc5e384e2f0fcdb0de51a09ab64f8f3b763637))
* **harden:** error and empty state coverage across data hooks ([4f3725f](https://github.com/Kohulan/WhichMovieToWatch/commit/4f3725f80195c313189775c2daf920e59e742fca))
* **harden:** guard concurrent fetches; disable buttons while loading ([0ff6d4d](https://github.com/Kohulan/WhichMovieToWatch/commit/0ff6d4d4549dfedac2d2075c52d174b0b71315d3))
* **harden:** sanitize TicketSearch input length and HTML tokens ([dfd32d6](https://github.com/Kohulan/WhichMovieToWatch/commit/dfd32d6feffc8c8e21e60d68aa2951a6730b930e))


### Performance Improvements

* composite accent-glow; cv-auto on movie grids; drop dead font deps ([3352972](https://github.com/Kohulan/WhichMovieToWatch/commit/3352972558c28f3cff4e6e422b87e2e50f966302))
* lazy-load routes; replace layout-property animations with transforms ([70f2aee](https://github.com/Kohulan/WhichMovieToWatch/commit/70f2aee57ff614fedee3c6729ba48e198a01d848))

## [2.1.0](https://github.com/Kohulan/WhichMovieToWatch/compare/v2.0.0...v2.1.0) (2026-03-17)


### Features

* **browse:** add Browse route, navbar tab, and MoreSheet integration ([58ffba7](https://github.com/Kohulan/WhichMovieToWatch/commit/58ffba763499a9e1ae4110c4a9888c501defd0c6))
* **browse:** add BrowseFilterSidebar with genre, rating, year, language, and runtime filters ([f5f6558](https://github.com/Kohulan/WhichMovieToWatch/commit/f5f6558c4b8d45729c9d38f7f13ef144e7e8b31a))
* **browse:** add BrowseMovieGrid component with poster cards, rating badges, and Load More ([dddad66](https://github.com/Kohulan/WhichMovieToWatch/commit/dddad66aa5c3df983ad6581fe62c9067ba8a7d06))
* **browse:** add BrowsePage with provider/sort dropdowns, filter sidebar, and movie grid ([ff217da](https://github.com/Kohulan/WhichMovieToWatch/commit/ff217dad5711222d1a44d1313f6c29f29b79646e))
* **browse:** add cinematic BrowseBentoHero with accent gradient and stats ([3558b40](https://github.com/Kohulan/WhichMovieToWatch/commit/3558b402be99458092749ba5a2d52059ef6b5b57))
* **browse:** add TMDB browse service with provider filtering, sorting, and caching ([dfd6252](https://github.com/Kohulan/WhichMovieToWatch/commit/dfd6252b65ddc42767bc38bfe03add5343cd50d3))
* **browse:** add useBrowseMovies hook with auto-fetch, pagination, and abort handling ([3068544](https://github.com/Kohulan/WhichMovieToWatch/commit/30685441ff1f8251d75cf13d20266ddf33e8dfaf))
* **browse:** add Zustand browse store with provider, sort, filter, and pagination state ([4af7c38](https://github.com/Kohulan/WhichMovieToWatch/commit/4af7c38518750e0e2e2a7ac2ec26451f0db87b48))
* **browse:** visual overhaul — glass cards, cinematic empty states, enhanced filter sidebar ([00421b1](https://github.com/Kohulan/WhichMovieToWatch/commit/00421b154ceb0338604aed05a51a985b4bd20f4f))


### Bug Fixes

* **browse:** address code review findings ([d7fec19](https://github.com/Kohulan/WhichMovieToWatch/commit/d7fec1952dc38ab5775b53b9e10360bb68ac5e12))
* **browse:** mobile responsiveness and text readability ([2cd1061](https://github.com/Kohulan/WhichMovieToWatch/commit/2cd1061dd505a06309c4a444632bea8433765613))
* **browse:** stabilize sidebar close behavior and improve testability ([9c7aec4](https://github.com/Kohulan/WhichMovieToWatch/commit/9c7aec4283aa5ddf0ae60e6c11b45f3de910b35a))


### Performance Improvements

* add CSS containment and content-visibility to movie card grids ([ac7a94f](https://github.com/Kohulan/WhichMovieToWatch/commit/ac7a94ff1b8218a928699969601f30303462b144))
* disable backdrop-blur on mobile, increase bg opacity for readability ([bc657f6](https://github.com/Kohulan/WhichMovieToWatch/commit/bc657f6f370222e3e70fe9ccc2784decad9d4936))
* reduce BentoCell animation complexity, optimize SW cache limits ([89b1603](https://github.com/Kohulan/WhichMovieToWatch/commit/89b16033d3a2b85d0c078c54f0a5048788045ac0))
* reduce ParallaxFallback particles and remove blur filters on mobile ([b56f2fa](https://github.com/Kohulan/WhichMovieToWatch/commit/b56f2fa75c209cfef3601ad66168eab83d75fe43))
* simplify box-shadows to 1-2 layers on mobile devices ([f934358](https://github.com/Kohulan/WhichMovieToWatch/commit/f934358ad40ab6530f145718ff327af1755eb74a))
* throttle gyroscope updates to ~16 FPS in SplineScene ([14cb268](https://github.com/Kohulan/WhichMovieToWatch/commit/14cb26856623dc20c28ab1472a8a60a231ab21f1))

## [1.2.0](https://github.com/Kohulan/WhichMovieToWatch/compare/v1.1.0...v1.2.0) (2026-02-21)


### Features

* add 3D-aware page transitions and wire CameraTransitionManager into AppShell ([7c11482](https://github.com/Kohulan/WhichMovieToWatch/commit/7c1148242ecdbc2472d172d13eb2cb3064d72df1))
* add 3D-aware page transitions and wire CameraTransitionManager into AppShell ([d64675e](https://github.com/Kohulan/WhichMovieToWatch/commit/d64675eeead1656feaa83d49cad00a01bdccfa73))
* add clay.css base styles with texture overlay and shadow presets ([5a6c182](https://github.com/Kohulan/WhichMovieToWatch/commit/5a6c182414a3c0c863cfa4aa5fdd4f38e7e77ff3))
* add clay.css base styles with texture overlay and shadow presets ([d265fcd](https://github.com/Kohulan/WhichMovieToWatch/commit/d265fcdb9a52fe1e3ced83d42194d2bddea66cd8))
* add ClayCard, ClayModal, ClayInput, ClayBadge, and ClaySkeletonCard components ([5899985](https://github.com/Kohulan/WhichMovieToWatch/commit/58999858d914f79f48a3358fb6ebcf9ad6ffea3a))
* add ClayCard, ClayModal, ClayInput, ClayBadge, and ClaySkeletonCard components ([0d45ef4](https://github.com/Kohulan/WhichMovieToWatch/commit/0d45ef4d93a2e2b3257f39d77802445cf1dbd3f0))
* add complete theme system with 6 variants, FOUC prevention, and useTheme hook ([9a15ba8](https://github.com/Kohulan/WhichMovieToWatch/commit/9a15ba846def387704bce2a0997429a76afae4c2))
* add complete theme system with 6 variants, FOUC prevention, and useTheme hook ([a027462](https://github.com/Kohulan/WhichMovieToWatch/commit/a027462ac963222b5f402cbfe049cf306484f938))
* add Content Security Policy meta tag to index.html ([907cfd3](https://github.com/Kohulan/WhichMovieToWatch/commit/907cfd392a9a6105f7c98b58affa7cd448618cc1))
* add Content Security Policy meta tag to index.html ([9429a5c](https://github.com/Kohulan/WhichMovieToWatch/commit/9429a5c60133cf997b706558ab84b4f5479fa5d6))
* add discovery, details, ratings, and search hooks ([b65bae8](https://github.com/Kohulan/WhichMovieToWatch/commit/b65bae8dea26bafafca6e976d99d52ac2e4a3170))
* add discovery, details, ratings, and search hooks ([d6595e7](https://github.com/Kohulan/WhichMovieToWatch/commit/d6595e7671aeac2894b25715ac45cc1667129252))
* add genre map and country names utility modules ([b9ffa35](https://github.com/Kohulan/WhichMovieToWatch/commit/b9ffa35e37b6716663c8778590b5de654c625743))
* add genre map and country names utility modules ([87f2dbf](https://github.com/Kohulan/WhichMovieToWatch/commit/87f2dbfc56d0772b66291ca8ae21e38b73af4833))
* add Lighthouse CI to deploy workflow and default OG/Twitter meta tags ([3d1a009](https://github.com/Kohulan/WhichMovieToWatch/commit/3d1a009e78d3f169be853c67944fabfe91624526))
* add Lighthouse CI to deploy workflow and default OG/Twitter meta tags ([cfe41db](https://github.com/Kohulan/WhichMovieToWatch/commit/cfe41db1ccfed874c8d3c42b1f76ce08aab2ad43))
* add metal hardware control components and showcase ([eb451de](https://github.com/Kohulan/WhichMovieToWatch/commit/eb451de093268597746de5d5d53aa84e501934b9))
* add metal hardware control components and showcase ([7f655ef](https://github.com/Kohulan/WhichMovieToWatch/commit/7f655ef7282afe0ee34bcd70fe829903ab3542b8))
* add metal.css base styles for brushed metal effects ([ddc92b7](https://github.com/Kohulan/WhichMovieToWatch/commit/ddc92b765dd819d50cdb9eafe3e15a4e2c4715b4))
* add metal.css base styles for brushed metal effects ([f6f8b75](https://github.com/Kohulan/WhichMovieToWatch/commit/f6f8b75e54170884daad08fb8058a4c687b23a0d))
* add morph transitions, backdrop crossfade, and layoutId hero expand ([30bd9b5](https://github.com/Kohulan/WhichMovieToWatch/commit/30bd9b5383af96cc668052ca883fe8f9b2ba5ec3))
* add morph transitions, backdrop crossfade, and layoutId hero expand ([7ef96e9](https://github.com/Kohulan/WhichMovieToWatch/commit/7ef96e92a13fb2947aba3f4875b2990d99da32f3))
* add Navbar, AppShell with clay reshape animation, and barrel export ([b24f063](https://github.com/Kohulan/WhichMovieToWatch/commit/b24f063e17cc950ef141dbe77b8fd90059a54cad))
* add Navbar, AppShell with clay reshape animation, and barrel export ([71509e1](https://github.com/Kohulan/WhichMovieToWatch/commit/71509e10014c909c7010c9f684d8d38a26cf687f))
* add netflix search ([1829b64](https://github.com/Kohulan/WhichMovieToWatch/commit/1829b64e16c07279be3df2c1f7859fc70113bf49))
* add persisted Zustand stores for preferences, movie history, and region ([bcefd94](https://github.com/Kohulan/WhichMovieToWatch/commit/bcefd9431dc7ba4bacb936020cec53fc63828108))
* add persisted Zustand stores for preferences, movie history, and region ([94d08b8](https://github.com/Kohulan/WhichMovieToWatch/commit/94d08b8b04816d21da3df44d4a4ac61230ddaab1))
* add privacy page, Simple Analytics, and update footer link ([2c2fc4f](https://github.com/Kohulan/WhichMovieToWatch/commit/2c2fc4f24a2344286a7ef349f32f06ba078d40a2))
* add privacy page, Simple Analytics, and update footer link ([782e71e](https://github.com/Kohulan/WhichMovieToWatch/commit/782e71eab06e67cf7145cfd35d6a6a38c9b674a4))
* add provider registry and taste engine utility modules ([9484858](https://github.com/Kohulan/WhichMovieToWatch/commit/94848585567be7a95bab485e1372bca0734e3f18))
* add provider registry and taste engine utility modules ([b0cbddf](https://github.com/Kohulan/WhichMovieToWatch/commit/b0cbddfa8b95bc125329d8afe7c8f193b25342ad))
* add responsive srcset to all TMDB poster and backdrop images ([39759b6](https://github.com/Kohulan/WhichMovieToWatch/commit/39759b67ed99fcd7f8e1f3a7dd52351d39c091bc))
* add responsive srcset to all TMDB poster and backdrop images ([a6e28b3](https://github.com/Kohulan/WhichMovieToWatch/commit/a6e28b3160c9b0c8ce8030388cab336c1b575088))
* add runtime stores and legacy localStorage migration hook ([ebc6e67](https://github.com/Kohulan/WhichMovieToWatch/commit/ebc6e672204bb6a3e850d481a903d09f57ef1385))
* add runtime stores and legacy localStorage migration hook ([5df01c7](https://github.com/Kohulan/WhichMovieToWatch/commit/5df01c7f3012a8eaedb9f78a9ab363488a41d7ec))
* add share UI and integrate into Discovery page ([79a0ccb](https://github.com/Kohulan/WhichMovieToWatch/commit/79a0ccb86128a57cf518ba2423007a9cbc84712a))
* add share UI and integrate into Discovery page ([ad9c9a6](https://github.com/Kohulan/WhichMovieToWatch/commit/ad9c9a6d54af56920230a3588108dbb7f524f900))
* add skeuomorphic material classes to metal.css and clay.css ([62c2333](https://github.com/Kohulan/WhichMovieToWatch/commit/62c23335f205a4b46f5f7388ecb8535cf79ce3bd))
* add skeuomorphic material classes to metal.css and clay.css ([25aed39](https://github.com/Kohulan/WhichMovieToWatch/commit/25aed395fdafd041cc0fdd6c5492f0a09a45594f))
* add trending, providers, and region hooks ([5d88d10](https://github.com/Kohulan/WhichMovieToWatch/commit/5d88d1032d24e9057e962abe1ce799b682e3fd7f))
* add trending, providers, and region hooks ([cca46ee](https://github.com/Kohulan/WhichMovieToWatch/commit/cca46eefd30e4255fdf3fbab24f48896efac970f))
* add TrendingPage, useDinnerTime, useFreeMovies, extend movieHistoryStore ([c42eefc](https://github.com/Kohulan/WhichMovieToWatch/commit/c42eefc1e7b312a272fd5aaa6c6f5931cb22cf92))
* add TrendingPage, useDinnerTime, useFreeMovies, extend movieHistoryStore ([131e26e](https://github.com/Kohulan/WhichMovieToWatch/commit/131e26e34896278e021dd01573e14904d58cda8c))
* add useSound hook, RotaryDial, and ThemeToggle components ([21fee1e](https://github.com/Kohulan/WhichMovieToWatch/commit/21fee1ebd8203f4f9ac80f95cd9028711440f527))
* add useSound hook, RotaryDial, and ThemeToggle components ([c4d9244](https://github.com/Kohulan/WhichMovieToWatch/commit/c4d9244430fdd0cadf48a4a94e991743f3e81173))
* advanced search ([fa319e9](https://github.com/Kohulan/WhichMovieToWatch/commit/fa319e98289873269adb6759fc1c1b19be0265af))
* apply skeuomorphic material enhancements to UI components ([5a7e904](https://github.com/Kohulan/WhichMovieToWatch/commit/5a7e9048de81e5987d70ac1d8b7829127d5d2a79))
* apply skeuomorphic material enhancements to UI components ([09ce0cd](https://github.com/Kohulan/WhichMovieToWatch/commit/09ce0cd0120c40b39277aaf26a17fa0f94c08cff))
* build DinnerTimePage, ServiceBranding, FreeMoviesPage ([7be8086](https://github.com/Kohulan/WhichMovieToWatch/commit/7be808670997d722bc6f7f2b17a9deda7662812e))
* build DinnerTimePage, ServiceBranding, FreeMoviesPage ([3f3f80a](https://github.com/Kohulan/WhichMovieToWatch/commit/3f3f80ad83c428300c966688b43bce2b65ac45a4))
* build DiscoveryPage + DiscoverPage route with onboarding gate ([bce048c](https://github.com/Kohulan/WhichMovieToWatch/commit/bce048c520cff79157c0ac381cac413e68a4c708))
* build DiscoveryPage + DiscoverPage route with onboarding gate ([00b23dd](https://github.com/Kohulan/WhichMovieToWatch/commit/00b23dd0d8e0c803b23b6b058028eb6d6bc4c8b5))
* build IndexedDB cache layer with TTL and SWR support ([73af9c6](https://github.com/Kohulan/WhichMovieToWatch/commit/73af9c669a33c86649c7a8d84793528e2d1fca58))
* build IndexedDB cache layer with TTL and SWR support ([f80c5fc](https://github.com/Kohulan/WhichMovieToWatch/commit/f80c5fcbf03319a0065714fdf1546a7dd90bb001))
* build movie display components — MovieHero, RatingBadges, GenreBadges, ProviderSection, MovieActions, TrailerLink ([bf6e6c0](https://github.com/Kohulan/WhichMovieToWatch/commit/bf6e6c0d370b8258bb1556ba55c39341158de59a))
* build movie display components — MovieHero, RatingBadges, GenreBadges, ProviderSection, MovieActions, TrailerLink ([7511be2](https://github.com/Kohulan/WhichMovieToWatch/commit/7511be28fa5df0d0257cdd4d5baf22efb0d84636))
* build OnboardingWizard + ProviderSelector + GenreSelector ([9d8320a](https://github.com/Kohulan/WhichMovieToWatch/commit/9d8320aa1ad3f91b7f4bfc88c3162495159e7249))
* build OnboardingWizard + ProviderSelector + GenreSelector ([753f239](https://github.com/Kohulan/WhichMovieToWatch/commit/753f23918df59d3070c59652a4821ae8a174c358))
* cleaner and smooth mobile animations, discover page bug fix ([a0a5638](https://github.com/Kohulan/WhichMovieToWatch/commit/a0a5638310bf23bad6cad6f61cb1a72724fbb071))
* complete React v2 app with updated README, favicons, and legacy cleanup ([08832f3](https://github.com/Kohulan/WhichMovieToWatch/commit/08832f3c8fae6d053172c2ef58db34662516b894))
* complete React v2 app with updated README, favicons, and legacy cleanup ([0893566](https://github.com/Kohulan/WhichMovieToWatch/commit/08935666fc9e056dc197be10b82b3529c424580c))
* copy icons to public/, create offline.html, update index.html icon refs ([1951b8c](https://github.com/Kohulan/WhichMovieToWatch/commit/1951b8ceb77d268190665f488b2a7a5c8c2a6f54))
* copy icons to public/, create offline.html, update index.html icon refs ([5bd051e](https://github.com/Kohulan/WhichMovieToWatch/commit/5bd051e3424c804e0fb98cbeeb5a38f7e66780fe))
* create 7 bento cell content components ([10f13c5](https://github.com/Kohulan/WhichMovieToWatch/commit/10f13c572aebf379a1e3883b79190bc325b58cae))
* create 7 bento cell content components ([6dd08af](https://github.com/Kohulan/WhichMovieToWatch/commit/6dd08af860e5b1fcdeb432b7f431e882f4ff2148))
* create AnimatedActionIcon and integrate into MovieActions ([0ae93e8](https://github.com/Kohulan/WhichMovieToWatch/commit/0ae93e81fcd1782a1efe8f581e2d45d67f57ee9a))
* create AnimatedActionIcon and integrate into MovieActions ([6d3b5d6](https://github.com/Kohulan/WhichMovieToWatch/commit/6d3b5d6a19f93830a2839d2061e852b68fcafe82))
* create BentoCell with materials, hover effects, and tap-to-expand ([65c0c95](https://github.com/Kohulan/WhichMovieToWatch/commit/65c0c95b2ad8e0226208f52631e14d0186f80f41))
* create BentoCell with materials, hover effects, and tap-to-expand ([fb7b617](https://github.com/Kohulan/WhichMovieToWatch/commit/fb7b61702c3f96b1ab1a1e70fadbaa46770e34d8))
* create BentoGrid responsive CSS Grid container ([ab30190](https://github.com/Kohulan/WhichMovieToWatch/commit/ab301909694d398ebe61e2b0c2a05990905388c0))
* create BentoGrid responsive CSS Grid container ([84d9a1b](https://github.com/Kohulan/WhichMovieToWatch/commit/84d9a1b88b7ff8d0bace8a107b53f7b13d1648d2))
* create CameraTransitionManager and camera state mapping ([e49e7b2](https://github.com/Kohulan/WhichMovieToWatch/commit/e49e7b281d6466f7fd5967cf221300eb248a3a1e))
* create CameraTransitionManager and camera state mapping ([a723050](https://github.com/Kohulan/WhichMovieToWatch/commit/a7230505d42089b5918d8e959309a62af6c09fc3))
* create HomePage, update routing and TabBar ([723f32a](https://github.com/Kohulan/WhichMovieToWatch/commit/723f32a1134aa6453d623209bb3118a1063842c4))
* create HomePage, update routing and TabBar ([ec188e7](https://github.com/Kohulan/WhichMovieToWatch/commit/ec188e7498cc981317f486e93411ec4b4055c269))
* create LoadingQuotes component and integrate into loading states ([382fe03](https://github.com/Kohulan/WhichMovieToWatch/commit/382fe03db8d2b2bc1abe8cbdac83545e1d336b7d))
* create LoadingQuotes component and integrate into loading states ([0aa784b](https://github.com/Kohulan/WhichMovieToWatch/commit/0aa784b45114a50a8e4d6715865d625878ad0fd9))
* create MotionProvider, animations.css, wire into App ([2164a4e](https://github.com/Kohulan/WhichMovieToWatch/commit/2164a4e7e148fed576eb77799a0272d2210360b6))
* create MotionProvider, animations.css, wire into App ([debcb8e](https://github.com/Kohulan/WhichMovieToWatch/commit/debcb8e43a11c1d82953d94132a54ea1bfb8f125))
* create OMDB and IPInfo service clients ([1a1b4fc](https://github.com/Kohulan/WhichMovieToWatch/commit/1a1b4fc3457dda4c9bd518357cb5eb865a08e915))
* create OMDB and IPInfo service clients ([ebca057](https://github.com/Kohulan/WhichMovieToWatch/commit/ebca057017de49c1f78b6cd9264bab32bbabc1a3))
* create PageTransition variants and enhance AppShell route transitions ([4d917cf](https://github.com/Kohulan/WhichMovieToWatch/commit/4d917cf93bbde258ca7290eef3411d0f2d7e58f3))
* create PageTransition variants and enhance AppShell route transitions ([7c10cdb](https://github.com/Kohulan/WhichMovieToWatch/commit/7c10cdb3ba39f049c31307e8d01b44690b8086e6))
* create ParallaxFallback component and Scene3DProvider ([3dd3ca2](https://github.com/Kohulan/WhichMovieToWatch/commit/3dd3ca200fef87009a6c863c9b3ba609d89dcb63))
* create ParallaxFallback component and Scene3DProvider ([0e33b7a](https://github.com/Kohulan/WhichMovieToWatch/commit/0e33b7a7b787be2ec99c2b005dc18923e1504c8b))
* create ReloadPrompt and mount PWA components in App.tsx ([185c55f](https://github.com/Kohulan/WhichMovieToWatch/commit/185c55fc004574d1b871a7d3ce3c84932ab6bfd2))
* create ReloadPrompt and mount PWA components in App.tsx ([2ea4e62](https://github.com/Kohulan/WhichMovieToWatch/commit/2ea4e627992000930c47c4fed8c79569b3d253d3))
* create ScrollReveal and StaggerContainer animation components ([83bf31a](https://github.com/Kohulan/WhichMovieToWatch/commit/83bf31a0b922df159e71a6c5141175543fc322bf))
* create ScrollReveal and StaggerContainer animation components ([bdc23ba](https://github.com/Kohulan/WhichMovieToWatch/commit/bdc23bad3ced67d1b96bad41e5e61562003ee17c))
* create SplineScene and SplineHero components ([1d98d23](https://github.com/Kohulan/WhichMovieToWatch/commit/1d98d237192123d08b1f64e1fc30db548f8a3287))
* create SplineScene and SplineHero components ([e78ff30](https://github.com/Kohulan/WhichMovieToWatch/commit/e78ff305a6a2c522c2011cb4d4820d17bd3d066b))
* create story card generator, share hook, and movie meta tags ([4772236](https://github.com/Kohulan/WhichMovieToWatch/commit/4772236a0431caec22018414342ab00c5540b30c))
* create story card generator, share hook, and movie meta tags ([b0555ca](https://github.com/Kohulan/WhichMovieToWatch/commit/b0555ca4311bd0f76479286ef14633b3d3a5b9cc))
* create TMDB API client and 5 endpoint services ([bbecb6f](https://github.com/Kohulan/WhichMovieToWatch/commit/bbecb6ff0e20a224b12f081db16a76e433715950))
* create TMDB API client and 5 endpoint services ([20aaa27](https://github.com/Kohulan/WhichMovieToWatch/commit/20aaa2763cf55b8d73ef8708389d50e9fefdbbb4))
* create TrendingBentoHero, DinnerTimeBentoHero, FreeMoviesBentoHero ([c79eefb](https://github.com/Kohulan/WhichMovieToWatch/commit/c79eefbf5ea4025fdc4f6078e281d4206dfc9060))
* create TrendingBentoHero, DinnerTimeBentoHero, FreeMoviesBentoHero ([0e9adbc](https://github.com/Kohulan/WhichMovieToWatch/commit/0e9adbcc0e7a8882e30ca35b17e46707fa762adc))
* create useDeviceOrientation hook and GyroscopeProvider ([ba3034b](https://github.com/Kohulan/WhichMovieToWatch/commit/ba3034baeefe4802bd9d5a0ca18f8cfebe9d7625))
* create useDeviceOrientation hook and GyroscopeProvider ([a9d29aa](https://github.com/Kohulan/WhichMovieToWatch/commit/a9d29aa82cb9af4893613d1ab990394ecf071790))
* create useInstallPrompt hook and InstallBanner component ([7b1d51d](https://github.com/Kohulan/WhichMovieToWatch/commit/7b1d51db71ada0e9c306c6fbead9daf26493d336))
* create useInstallPrompt hook and InstallBanner component ([fe79749](https://github.com/Kohulan/WhichMovieToWatch/commit/fe797492a2dd93410f11708c0b6c6238686e56b5))
* create useSplineTheme hook and integrate into SplineScene ([7af689c](https://github.com/Kohulan/WhichMovieToWatch/commit/7af689c4c7b6570c5e2944cdca34a630e338a161))
* create useSplineTheme hook and integrate into SplineScene ([fceffbb](https://github.com/Kohulan/WhichMovieToWatch/commit/fceffbb3b2650fd15e05339dc0bbb08265d8176b))
* create Zustand theme store with localStorage persistence ([332ddff](https://github.com/Kohulan/WhichMovieToWatch/commit/332ddffcdedb4e0c1c10759c9da4dbab12e57774))
* create Zustand theme store with localStorage persistence ([f377531](https://github.com/Kohulan/WhichMovieToWatch/commit/f377531d50ca19a56130ba26f164a09b3a57b514))
* extend searchStore, add useVoiceSearch hook, DualRangeSlider ([c4a52e8](https://github.com/Kohulan/WhichMovieToWatch/commit/c4a52e8efa5c8f1f30ea58f45688a40ce90a5f1c))
* extend searchStore, add useVoiceSearch hook, DualRangeSlider ([f4f292d](https://github.com/Kohulan/WhichMovieToWatch/commit/f4f292de61071901c17d9766ad40d1191ca93aeb))
* find the movie globally ([9244113](https://github.com/Kohulan/WhichMovieToWatch/commit/92441137db76ba76082cd933b06901e8795587a7))
* implement OnboardingWizard with ClayModal + progress dots ([ea8d22b](https://github.com/Kohulan/WhichMovieToWatch/commit/ea8d22b216dfba065aefc36e899dcc06bab151f1))
* implement OnboardingWizard with ClayModal + progress dots ([ce887d3](https://github.com/Kohulan/WhichMovieToWatch/commit/ce887d3aa74bf29760bf5f9126f0e1d602739f62))
* improved animations and code formatting ([a72f120](https://github.com/Kohulan/WhichMovieToWatch/commit/a72f120307017f9a8720cfe720c41282da4668ba))
* improved mobile menu navigation ([e386d9f](https://github.com/Kohulan/WhichMovieToWatch/commit/e386d9ff8d1f90ca8da1361ffc288355eefffefc))
* improved visual appeal ([bb47ce9](https://github.com/Kohulan/WhichMovieToWatch/commit/bb47ce91d9002339c975a69d08dd6c79992f08d9))
* improved visual appeal ([a0e1e8f](https://github.com/Kohulan/WhichMovieToWatch/commit/a0e1e8f4528e509a8e239d7f9f2dbab5a8cdf8c0))
* install detect-gpu + spline deps, create GPU detection hooks and scene3d store ([c8d5de8](https://github.com/Kohulan/WhichMovieToWatch/commit/c8d5de84d706aced5cc5ab3958743d96b673c7ae))
* install detect-gpu + spline deps, create GPU detection hooks and scene3d store ([8d9b906](https://github.com/Kohulan/WhichMovieToWatch/commit/8d9b90666a2a8ceb0912ed43c716950bed6ddfbb))
* install idb and create shared TypeScript type definitions ([7872f83](https://github.com/Kohulan/WhichMovieToWatch/commit/7872f83d352d1d96b5d03743b018017bc6ddf8ed))
* install idb and create shared TypeScript type definitions ([8039c42](https://github.com/Kohulan/WhichMovieToWatch/commit/8039c422270f0028f022f4a5be63534c2765afe5))
* install sonner and create shared infrastructure components and hooks ([b557d85](https://github.com/Kohulan/WhichMovieToWatch/commit/b557d857a38194144350b18d3c3a877c84f93aaa))
* install sonner and create shared infrastructure components and hooks ([c499040](https://github.com/Kohulan/WhichMovieToWatch/commit/c49904019afdb0a604e14d8d553609fae2ce698f))
* install vite-plugin-pwa and configure service worker + manifest ([2affdce](https://github.com/Kohulan/WhichMovieToWatch/commit/2affdce16a7dc829075aa5e8c000daa5ce66147a))
* install vite-plugin-pwa and configure service worker + manifest ([67c33b9](https://github.com/Kohulan/WhichMovieToWatch/commit/67c33b9cc6530733f97ea791694712e420595640))
* integrate bento heroes into Trending, Dinner Time, and Free Movies page wrappers ([3a734f7](https://github.com/Kohulan/WhichMovieToWatch/commit/3a734f733d29cae0ba2d4cf8c6a6d61bcc34f692))
* integrate bento heroes into Trending, Dinner Time, and Free Movies page wrappers ([8db68ba](https://github.com/Kohulan/WhichMovieToWatch/commit/8db68bacf9c446b60e501d1cbd0ad7d37ed371a0))
* integrate scroll reveals into all content pages ([c253e63](https://github.com/Kohulan/WhichMovieToWatch/commit/c253e63af1387ad4a161da0069331c7b3e17cd52))
* integrate scroll reveals into all content pages ([1af8381](https://github.com/Kohulan/WhichMovieToWatch/commit/1af8381fa149d2870985ab26d0e0ac232314a1a8))
* integrate SplineHero into AppShell route-aware opacity wrapper ([0fe2607](https://github.com/Kohulan/WhichMovieToWatch/commit/0fe260700e0c1023af82081b5515886bc5671d7c))
* integrate SplineHero into AppShell route-aware opacity wrapper ([0e223c9](https://github.com/Kohulan/WhichMovieToWatch/commit/0e223c98d2c883a3db3eb44f9a7edf9fdd4b37eb))
* Netflix-style dramatic splash screen redesign ([ea66ca2](https://github.com/Kohulan/WhichMovieToWatch/commit/ea66ca2935c11a0343677bbce4f4e893f70ae748))
* Netflix-style dramatic splash screen redesign ([414ab61](https://github.com/Kohulan/WhichMovieToWatch/commit/414ab619ce0a7371b7e18e1aef822896e36b3593))
* optimize Spline rendering and build output ([5a71561](https://github.com/Kohulan/WhichMovieToWatch/commit/5a71561fa55f581d192910f7364b5da077461dbf))
* optimize Spline rendering and build output ([0a95f9e](https://github.com/Kohulan/WhichMovieToWatch/commit/0a95f9e508169fe3cbce089701fbc45acaa77754))
* scaffold React 19 + Vite 6 + TypeScript project foundation ([dc6b3df](https://github.com/Kohulan/WhichMovieToWatch/commit/dc6b3df8657b31efdb3ff2e0f8f5ce9d6deec59f))
* scaffold React 19 + Vite 6 + TypeScript project foundation ([4215d97](https://github.com/Kohulan/WhichMovieToWatch/commit/4215d976c94951b7c2f784caeb378c188cedf822))
* showcase page with all 12 components and Vite deploy workflow ([1f74c0a](https://github.com/Kohulan/WhichMovieToWatch/commit/1f74c0ac8d6e47fb3384c139facce045e5f3b67d))
* showcase page with all 12 components and Vite deploy workflow ([2494edd](https://github.com/Kohulan/WhichMovieToWatch/commit/2494edd37d0ecc8aeeb42834184e3ee10cc9db1a))
* TabBar sliding indicator, SearchModal backdrop blur, AppShell blob animation ([0de2ce7](https://github.com/Kohulan/WhichMovieToWatch/commit/0de2ce71f88ba87df993b36ec96fdb1e5972b617))
* TabBar sliding indicator, SearchModal backdrop blur, AppShell blob animation ([381340b](https://github.com/Kohulan/WhichMovieToWatch/commit/381340bd275bdcbf81aabacc43e2924c1617c4c4))
* updated favico ([6e2adbc](https://github.com/Kohulan/WhichMovieToWatch/commit/6e2adbc9b798be357e186b94cb8d30d7af4a39d2))
* updated favico ([be4e61e](https://github.com/Kohulan/WhichMovieToWatch/commit/be4e61eadff8b5c249df62e396673710a430c755))
* wire all Phase 3 features — routes, TabBar, search, Toast, skip nav ([8ce7200](https://github.com/Kohulan/WhichMovieToWatch/commit/8ce720075559d9d6a18e96d3c42d0dae49ae281b))
* wire all Phase 3 features — routes, TabBar, search, Toast, skip nav ([d123601](https://github.com/Kohulan/WhichMovieToWatch/commit/d12360130dbe8ad49bf1ab73ea0f48113ae64397))
* wire Scene3DProvider into App.tsx, add route-aware 3D/parallax layer to AppShell ([0b4ab02](https://github.com/Kohulan/WhichMovieToWatch/commit/0b4ab0263fcd33579713b3a621357d2996c1e72c))
* wire Scene3DProvider into App.tsx, add route-aware 3D/parallax layer to AppShell ([cf49cca](https://github.com/Kohulan/WhichMovieToWatch/commit/cf49cca0d0c47d1ef71f78163ebac7133120f840))


### Bug Fixes

* 3d spline detection and rendering ([2fd5964](https://github.com/Kohulan/WhichMovieToWatch/commit/2fd5964749bd5be214aded246a81ab9e8e21fb7c))
* address visual feedback — colors, metal, transitions, dropdown, splash ([07a8ff6](https://github.com/Kohulan/WhichMovieToWatch/commit/07a8ff6d278b111a4f96d187cacc9635328d42e8))
* address visual feedback — colors, metal, transitions, dropdown, splash ([1db0de0](https://github.com/Kohulan/WhichMovieToWatch/commit/1db0de0982d06b8ee4f100359891e5e53b2832dd))
* advanced search ([dc72f8a](https://github.com/Kohulan/WhichMovieToWatch/commit/dc72f8a1fbc15b32a5a4f62f5c73a98c37d35d67))
* advanced search ([3dad49a](https://github.com/Kohulan/WhichMovieToWatch/commit/3dad49a5e8afbfa5cc44ede902340437863a7334))
* advanced search filters ([e602e65](https://github.com/Kohulan/WhichMovieToWatch/commit/e602e65e41285c46c671a0bae88fdbcdaf543d0d))
* advanced search filters ([a1a0e41](https://github.com/Kohulan/WhichMovieToWatch/commit/a1a0e417e8c263fc47e9949cefbf80618cad646d))
* cleanup ([63c3e43](https://github.com/Kohulan/WhichMovieToWatch/commit/63c3e43d82e4add58de2880690cb28b04f04d0f6))
* CNAME for GitHub Pages domain ([f70d877](https://github.com/Kohulan/WhichMovieToWatch/commit/f70d8776672967ded07967102cacb50b6f4d2411))
* comprehensive layout fixes across all pages ([a8e6c5e](https://github.com/Kohulan/WhichMovieToWatch/commit/a8e6c5e0923bfe7aee3fb0dcb2610e326cd9c404))
* comprehensive layout fixes across all pages ([925f6b9](https://github.com/Kohulan/WhichMovieToWatch/commit/925f6b9c26b748b892d8ab4de70a25fbd0737e7e))
* copy movies.txt to public/ so Vite includes it in production build ([537c069](https://github.com/Kohulan/WhichMovieToWatch/commit/537c06985e80b39e3d8fb857a568e87f089c793b))
* copy movies.txt to public/ so Vite includes it in production build ([4353433](https://github.com/Kohulan/WhichMovieToWatch/commit/4353433f31fbd219b29eec33471f44b4b55aa21f))
* demo and explore app links in README ([5154d90](https://github.com/Kohulan/WhichMovieToWatch/commit/5154d907f46147d67d61aabea509b7345c9b45e7))
* discover links and sharing ([eb4e893](https://github.com/Kohulan/WhichMovieToWatch/commit/eb4e893b7761fb530ff8228a9563e1f706944e12))
* fetching movie accoding to preferences ([eb8c8a6](https://github.com/Kohulan/WhichMovieToWatch/commit/eb8c8a60d0d7bccc00e9ff159b31470bdb232b60))
* find movie ([2f0318a](https://github.com/Kohulan/WhichMovieToWatch/commit/2f0318a88311254aca473646ce6f9c201b460c67))
* find the movie globally ([f492c13](https://github.com/Kohulan/WhichMovieToWatch/commit/f492c13ec97c612bdd9f993a9ae57d0d599ee063))
* fix TypeScript errors blocking production build ([a892d45](https://github.com/Kohulan/WhichMovieToWatch/commit/a892d4571a1e7fc299e93ec1ec25fe4e689148e8))
* fix TypeScript errors blocking production build ([703d2b3](https://github.com/Kohulan/WhichMovieToWatch/commit/703d2b34b67cf25dd4b0a0d0c13e1ef1e3da4c00))
* handle detect-gpu FALLBACK type for ad-blocker resilient 3D detection ([54a3f8b](https://github.com/Kohulan/WhichMovieToWatch/commit/54a3f8b4d6310642fd91c5449389e3b8d7e87c6c))
* keyboard navigation flow and focus management ([491b1ac](https://github.com/Kohulan/WhichMovieToWatch/commit/491b1ac241645e2bbe5c21d7c3cb33febb14be39))
* keyboard navigation flow and focus management ([596e01c](https://github.com/Kohulan/WhichMovieToWatch/commit/596e01ccbdf9687e3fcf20bc8ace318e43161e30))
* light mode in dinner time ([2a71366](https://github.com/Kohulan/WhichMovieToWatch/commit/2a71366ae8c297079df6d35fd9fb18bb1fb0b181))
* love button feedback ([f12aa59](https://github.com/Kohulan/WhichMovieToWatch/commit/f12aa59cf29a8bbf1f3f990d97d329b67e061578))
* movie poster visibility ([193c75e](https://github.com/Kohulan/WhichMovieToWatch/commit/193c75e8f46d161003599409a4bdd12514375de8))
* netflix search ([16b1669](https://github.com/Kohulan/WhichMovieToWatch/commit/16b16693426a3f176b6e54cf17b25bcab78a36c2))
* netflix search improvements ([8bb11bc](https://github.com/Kohulan/WhichMovieToWatch/commit/8bb11bc9abfd7f6755f81a54ba91c848621dcfc1))
* np build failure page transition ([1417d9f](https://github.com/Kohulan/WhichMovieToWatch/commit/1417d9f0e5c4e0031aa7bbe394567df6fa54957f))
* preferences ([d197335](https://github.com/Kohulan/WhichMovieToWatch/commit/d1973358ae1776e61ca155f76aab4829db90d10e))
* provider filtering with candidate verification and multi-select onboarding ([bf7e26a](https://github.com/Kohulan/WhichMovieToWatch/commit/bf7e26aa638f8ea010fe3ad599739075bacea234))
* redesign metal buttons — subtle gradient, multi-directional shadows ([62ccc49](https://github.com/Kohulan/WhichMovieToWatch/commit/62ccc494ad9e6595519a21fd8d0ff016d3cf6398))
* redesign metal buttons — subtle gradient, multi-directional shadows ([0b80729](https://github.com/Kohulan/WhichMovieToWatch/commit/0b80729b944f20f317f4dee0d1edf4d736acd891))
* remove .planning from tracking and fix gitignore pattern ([2f14ff3](https://github.com/Kohulan/WhichMovieToWatch/commit/2f14ff3acf5f400d087ed056d89bd5f1beb2e72f))
* replace silent dial-tick.mp3 with audible mechanical click sound ([bc544fa](https://github.com/Kohulan/WhichMovieToWatch/commit/bc544fa3ba4dc18a90b845e4faeafe9c8052b2bd))
* replace silent dial-tick.mp3 with audible mechanical click sound ([6aba1f7](https://github.com/Kohulan/WhichMovieToWatch/commit/6aba1f7267444f62c684aa7fa2ceb7a983e3f891))
* revise plans based on checker feedback ([c6145be](https://github.com/Kohulan/WhichMovieToWatch/commit/c6145be90d494ef34cf9c79568284ffb3feed11e))
* search light mode ([bb11e4f](https://github.com/Kohulan/WhichMovieToWatch/commit/bb11e4f4b6e2b7d40e45dd4c8e094fcbc2b68a4c))
* update light mode ([11162dc](https://github.com/Kohulan/WhichMovieToWatch/commit/11162dc387c4b2d53cb9f8cca54306b741862441))
* use BASE_URL for dial-tick.mp3 fetch path in production ([3e0a9a1](https://github.com/Kohulan/WhichMovieToWatch/commit/3e0a9a19ead4c23ecb9f485565350a764fba4a4d))
* use BASE_URL for dial-tick.mp3 fetch path in production ([e7e8467](https://github.com/Kohulan/WhichMovieToWatch/commit/e7e84673b3ab1b32af770f2481848873e13b343d))
* visual clean up in title ([25d1d9f](https://github.com/Kohulan/WhichMovieToWatch/commit/25d1d9f99c381f4b1baba334821a6d78e3ed1262))
* visual elements in pop up ([86b2b67](https://github.com/Kohulan/WhichMovieToWatch/commit/86b2b67e8bd5d6e65dfa8c81207e8734b9506d5d))
* visual elements in pop up ([7434098](https://github.com/Kohulan/WhichMovieToWatch/commit/743409838379728e7235afa583f80d227ad72b50))
* visual optimizations ([f591bd8](https://github.com/Kohulan/WhichMovieToWatch/commit/f591bd88f004badac6207ac14423fc92476a6abb))
* WCAG AA color contrast and ARIA landmarks across all themes ([d8fabd6](https://github.com/Kohulan/WhichMovieToWatch/commit/d8fabd6b670e2dcb366ee038336b96906d4a5e61))
* WCAG AA color contrast and ARIA landmarks across all themes ([2d06cdd](https://github.com/Kohulan/WhichMovieToWatch/commit/2d06cdd4d30ccb1203cd4c4cd3b3317faee9e325))

## [1.1.0](https://github.com/Kohulan/WhichMovieToWatch/compare/v1.0.0...v1.1.0) (2025-07-25)


### Features

* improved animations ([f74d180](https://github.com/Kohulan/WhichMovieToWatch/commit/f74d180630e00a93e546c3e050e7663abdf24ee3))
* improved link sharing ([be4c355](https://github.com/Kohulan/WhichMovieToWatch/commit/be4c35540cfd2b7125aae56636008c3f0af2b763))
* light mode & github link ([42c7015](https://github.com/Kohulan/WhichMovieToWatch/commit/42c701521737fdd0515b9f4ac418cb330255451e))
* light mode & github link ([26fa393](https://github.com/Kohulan/WhichMovieToWatch/commit/26fa39310b952553e73fbaf9ed27cb6361132359))
* trending movies ([d8b8696](https://github.com/Kohulan/WhichMovieToWatch/commit/d8b8696c4f686aa86bc24712bd0f3f711c8b90e0))


### Bug Fixes

* cleanup and tending movies update ([c80a3ee](https://github.com/Kohulan/WhichMovieToWatch/commit/c80a3eef77291ccd072215a729e7f79066b9c5a6))
* footer colour ([914be45](https://github.com/Kohulan/WhichMovieToWatch/commit/914be45ed284621ea013f7ec043c10f62b422c54))
* instagram share ([e00ca6f](https://github.com/Kohulan/WhichMovieToWatch/commit/e00ca6f5822b09b58f01e10d40fe47af437bac63))
* metadata CITATION.cff ([a382c96](https://github.com/Kohulan/WhichMovieToWatch/commit/a382c965992639e931e6ee41cc5dd1ab3f85d922))
* remove api ([f443d2e](https://github.com/Kohulan/WhichMovieToWatch/commit/f443d2e661470789a720c176afde57c871605d06))
* share buttons ([944aa8e](https://github.com/Kohulan/WhichMovieToWatch/commit/944aa8e84d86154561f1ba24a5b39283aace201d))
* sharing instagram ([e41d60b](https://github.com/Kohulan/WhichMovieToWatch/commit/e41d60b1ee24bfdd53a69ec6c22f33d291b52198))
* story card generation ([8824bae](https://github.com/Kohulan/WhichMovieToWatch/commit/8824bae3a6dcc19664f2492630a89eb11965be65))
* update logos ([35c0701](https://github.com/Kohulan/WhichMovieToWatch/commit/35c07016eea65ddbf088d372447e99c7256ddf19))
* update logos no animation ([9cdc306](https://github.com/Kohulan/WhichMovieToWatch/commit/9cdc306b006296048d3b19963e63566e88ce75aa))
* update meta tags and story ([8b2f3cf](https://github.com/Kohulan/WhichMovieToWatch/commit/8b2f3cff69d7af00cd6f3f0a9bba29a34dadcbfa))
* update meta tags and story cards ([6c7fb2b](https://github.com/Kohulan/WhichMovieToWatch/commit/6c7fb2bdc7d845ef0b30b8f45d84db5835d5a135))
* update meta tags and story cards cors ([3d22ae4](https://github.com/Kohulan/WhichMovieToWatch/commit/3d22ae4ac03bc5d5a07576890e8e14a7293b3231))
* update meta tags and story cards cors ([d7ac724](https://github.com/Kohulan/WhichMovieToWatch/commit/d7ac7249133026f9251c8090dc783bb5113d2770))
* update meta tags and story cards cors ([8227e5f](https://github.com/Kohulan/WhichMovieToWatch/commit/8227e5f0b2396ba849358524c4a6913ed90b45b6))
* update meta tags and story cards cors ([f154827](https://github.com/Kohulan/WhichMovieToWatch/commit/f154827e399c1f1be77769e7cd0cfd374806c5cd))
* update meta tags and story cards cors ([9e7cbdf](https://github.com/Kohulan/WhichMovieToWatch/commit/9e7cbdfe74da8b6004d77a9b560f859f31ca333f))
* update share logos ([1f7f815](https://github.com/Kohulan/WhichMovieToWatch/commit/1f7f81595cb942b5705003526a73de81e39a4c0e))

## 1.0.0 (2025-02-12)


### Features

* add CITATION.cff ([c3e306c](https://github.com/Kohulan/WhichMovieToWatch/commit/c3e306cdf83bf4505668d6cde0857d084970e947))
* add demo image ([d2fb795](https://github.com/Kohulan/WhichMovieToWatch/commit/d2fb795a0f3ae8a70136e334fb397df4fc15ad4f))
* add OMDB deploy.yml ([bd068e3](https://github.com/Kohulan/WhichMovieToWatch/commit/bd068e35b9291e124c925c84c1d9fb43c5d8d413))
* add prefernces ([bb5c137](https://github.com/Kohulan/WhichMovieToWatch/commit/bb5c137da12e7299c7323d6e47551d89f82f95ea))
* add README.md ([610057d](https://github.com/Kohulan/WhichMovieToWatch/commit/610057d2ef99bdfb7c30b23af6cac84bcaed0e2f))
* add release please ([514f291](https://github.com/Kohulan/WhichMovieToWatch/commit/514f29151f0f89686e0bf3e365a6d0b0192713af))
* automated domain update ([a222c5f](https://github.com/Kohulan/WhichMovieToWatch/commit/a222c5f3e758b4ca0fb6d51e3eebc53812f7a781))
* complete code cleanup ([fc29144](https://github.com/Kohulan/WhichMovieToWatch/commit/fc29144d9344e20fa9fae1ea322b765c9a4dd487))
* Create deploy.yml ([8b19d99](https://github.com/Kohulan/WhichMovieToWatch/commit/8b19d99ad2f8e781a3cfc8ecba280e072d47c199))
* dinner time movie fetcher ([4857c63](https://github.com/Kohulan/WhichMovieToWatch/commit/4857c6365d654f00ce5f5b0472dd465c33355f18))
* disclaimers ([bb92b5b](https://github.com/Kohulan/WhichMovieToWatch/commit/bb92b5b2fd235f0a7c79c6d53e6773a71590c239))
* fetch new youtube free movie ([b894748](https://github.com/Kohulan/WhichMovieToWatch/commit/b89474878f292bee001c2827c0e2da4ffee4e83f))
* initial commit of the website ([9f2b516](https://github.com/Kohulan/WhichMovieToWatch/commit/9f2b516fdfec71f8bc6da276355f348fa0aa7d1f))
* Privacy policy ([2a51f60](https://github.com/Kohulan/WhichMovieToWatch/commit/2a51f60dc09c997b59e188ff416a3f47edd1368a))
* Ratings and Trailer ([d4988e3](https://github.com/Kohulan/WhichMovieToWatch/commit/d4988e34c6f8b0e041be883a62bec71903f10def))
* ratings for free movie ([078f2ee](https://github.com/Kohulan/WhichMovieToWatch/commit/078f2eeafd09c810bc4ea30fbd6c28b4d10ed9e0))
* search movies ([2bcc7ef](https://github.com/Kohulan/WhichMovieToWatch/commit/2bcc7efa89ffeaf8edca660c2a4c3fe1027a9db9))
* simple privacy based analytics ([d0faae2](https://github.com/Kohulan/WhichMovieToWatch/commit/d0faae2c29daef56e174a72b68aceed3d9f4f910))
* Update LICENSE with common clause ([f878838](https://github.com/Kohulan/WhichMovieToWatch/commit/f8788383a112966a920fbedf19ddc2e16ab479dc))
* youtube free movie ([f5587ea](https://github.com/Kohulan/WhichMovieToWatch/commit/f5587ead383320a9b8c356c509e0c6bd2b78a9bd))


### Bug Fixes

* add preferences ([ebd1405](https://github.com/Kohulan/WhichMovieToWatch/commit/ebd1405b5cfbc68e57defecdfaebb29fdf46fc52))
* alignment for mobile ([6ff79ea](https://github.com/Kohulan/WhichMovieToWatch/commit/6ff79ea453c4d5967b2f5409552e04dbd1092fc6))
* alignment of the buttons ([9d01fe6](https://github.com/Kohulan/WhichMovieToWatch/commit/9d01fe610c6959f25202373b9150f7de04f2f554))
* alignment of the buttons ([3983d95](https://github.com/Kohulan/WhichMovieToWatch/commit/3983d95da6f3b760446f4db91fbcb45fdcea3695))
* automatic domain update ([bc26184](https://github.com/Kohulan/WhichMovieToWatch/commit/bc2618477ce6da655df662ba3d143fd46f1fff3e))
* clustermaps ([c73c7cb](https://github.com/Kohulan/WhichMovieToWatch/commit/c73c7cb2a90a55b4b1ea8cc3487e8ae35925104f))
* clustermaps ([b4c7ad4](https://github.com/Kohulan/WhichMovieToWatch/commit/b4c7ad45513897e9086345dd264d08ddb69a8175))
* clustermaps ([a898390](https://github.com/Kohulan/WhichMovieToWatch/commit/a898390fca6cb6a8ebfdd5de7c6bec7a5a1db59b))
* clustermaps invisible ([279412a](https://github.com/Kohulan/WhichMovieToWatch/commit/279412a397ac504b5ff5490f4c680f09e92f4dd8))
* clustermaps invisible ([9b90223](https://github.com/Kohulan/WhichMovieToWatch/commit/9b90223c8bc718e07742493f41ea45263f11d71c))
* favicon ([f1ff451](https://github.com/Kohulan/WhichMovieToWatch/commit/f1ff4516eb24ba8efd12bab2d05dcb20bd51513e))
* fetch new youtube free movie ([264325e](https://github.com/Kohulan/WhichMovieToWatch/commit/264325eedf72fed0b45481ac29465489f252fb09))
* fetch new youtube free movie ([73450bc](https://github.com/Kohulan/WhichMovieToWatch/commit/73450bc4c3dc0cb20e852ff36335c14005d3b7e1))
* free movie list cleanup ([7d87244](https://github.com/Kohulan/WhichMovieToWatch/commit/7d87244075eea02395d525d98a9626b5e2415a4f))
* geolocation ([372dd68](https://github.com/Kohulan/WhichMovieToWatch/commit/372dd68b423a8a6bbcc0c7611a576b903b8b044d))
* get major streaming service ([d190dbf](https://github.com/Kohulan/WhichMovieToWatch/commit/d190dbf5b0f739ed84102e34ff13989b65c6d979))
* Github token deploy.yml ([4068ac4](https://github.com/Kohulan/WhichMovieToWatch/commit/4068ac4b1afcddbb04dbd001d6f1a1d720169011))
* improve README.md ([3525327](https://github.com/Kohulan/WhichMovieToWatch/commit/35253272e5436bd80822ef97a7976d63b922f787))
* initialization of webpage with API key ([45cba2e](https://github.com/Kohulan/WhichMovieToWatch/commit/45cba2eed3c2b086c5a9bf1740e44ff68ef1c154))
* initialization of webpage with API key ([2edec0d](https://github.com/Kohulan/WhichMovieToWatch/commit/2edec0d0b3ab4586b6b4248d4209d2678f216180))
* movie selection ([e601944](https://github.com/Kohulan/WhichMovieToWatch/commit/e601944dcc16aa0bea3f90fa195807ff413fe950))
* next button ([12c41bb](https://github.com/Kohulan/WhichMovieToWatch/commit/12c41bb533a4492e56cf808ded67185c0b6d76c3))
* next button ([62f3661](https://github.com/Kohulan/WhichMovieToWatch/commit/62f36619721cd3da6827f14e9de94f0baf786989))
* remove clustrmaps ([54fd0eb](https://github.com/Kohulan/WhichMovieToWatch/commit/54fd0ebf827b1f6ac4b09e7ab23f435c778dfe91))
* simple privacy based analytics meta ([7f2b978](https://github.com/Kohulan/WhichMovieToWatch/commit/7f2b97802b89da3f2fa5662314e03c3ce7c5a641))
* simple privacy based analytics meta ([8dda305](https://github.com/Kohulan/WhichMovieToWatch/commit/8dda305aa851db1a56f4f39668e4a97aa55bbf07))
* typo README.md ([fc2c3f2](https://github.com/Kohulan/WhichMovieToWatch/commit/fc2c3f2406632beb070be9a416e5efdc3460512a))
* update the website image ([5985867](https://github.com/Kohulan/WhichMovieToWatch/commit/59858671f2f3068af247d43f3492cc9fd9d3941d))
* website image update ([fdf02ba](https://github.com/Kohulan/WhichMovieToWatch/commit/fdf02ba1531476b7576b285692edf85b4618595b))
* youtube free movie ([80e9604](https://github.com/Kohulan/WhichMovieToWatch/commit/80e9604713411c5824378ace0165c3f41d90d7c4))
* youtube free movie ([4a21d69](https://github.com/Kohulan/WhichMovieToWatch/commit/4a21d692eba892052c04f23f72f92c4d9b57e771))
