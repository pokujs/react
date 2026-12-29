# Changelog

## [2.0.0](https://github.com/pokujs/react/compare/react-v1.5.2...react-v2.0.0) (2026-12-29)


### ⚠ BREAKING CHANGES

* The adapter now requires Poku 4.6.0 or later.

### Features

* use DOM 2 for assertion formatting and polling ([#36](https://github.com/pokujs/react/issues/36)) ([dc7f91a](https://github.com/pokujs/react/commit/dc7f91a20090a7f2a236e23068dc89ef09fd3df1))

## [1.5.2](https://github.com/pokujs/react/compare/react-v1.5.1...react-v1.5.2) (2026-10-22)


### Bug Fixes

* stabilize scoped React rendering across runtimes ([#29](https://github.com/pokujs/react/issues/29)) ([8fea107](https://github.com/pokujs/react/commit/8fea10792910e7cda3c3cfe6a0246982dc47ab0e))

## [1.5.1](https://github.com/pokujs/react/compare/react-v1.5.0...react-v1.5.1) (2026-04-22)

### Bug Fixes

- use --preload for Bun instead of --import ([#22](https://github.com/pokujs/react/issues/22)) ([bd4a8dc](https://github.com/pokujs/react/commit/bd4a8dc0babcb711982da1fed58769fa20009f10))

## [1.5.0](https://github.com/pokujs/react/compare/react-v1.4.0...react-v1.5.0) (2026-04-20)

### Features

- add concurrent scope isolation ([#19](https://github.com/pokujs/react/issues/19)) ([f8d7370](https://github.com/pokujs/react/commit/f8d73708d8adf8d32ec43d9eb94e54b43e969763))

## [1.4.0](https://github.com/pokujs/react/compare/react-v1.3.0...react-v1.4.0) (2026-04-05)

### Features

- extract shared DOM/testing core to @pokujs/dom + benchmark suite ([#14](https://github.com/pokujs/react/issues/14)) ([cc60962](https://github.com/pokujs/react/commit/cc6096274a4b736d24031e5523668cf8320f956e))
- optimize react testing runtime and add prettier ([#6](https://github.com/pokujs/react/issues/6)) ([424194b](https://github.com/pokujs/react/commit/424194b2c5bdc5f8c3d3c7a41bc91b50d51dd38c))
- refactor plugin internals and stabilize isolation:none ([#8](https://github.com/pokujs/react/issues/8)) ([cd2d93d](https://github.com/pokujs/react/commit/cd2d93d41f913c0a581663a8f9e261c2c6574f27))

### Bug Fixes

- add missing @pokujs/dom dependency and update to ^1.0.1 ([5b82a9a](https://github.com/pokujs/react/commit/5b82a9ab26cc187e6edd0a0d76d74acd01d6ba2a))
- add repository metadata required for npm provenance ([#4](https://github.com/pokujs/react/issues/4)) ([f20b16a](https://github.com/pokujs/react/commit/f20b16a9ab72bb957743c7739a926d0bfb851f68))
- clarify Deno compatibility guidance in README ([#2](https://github.com/pokujs/react/issues/2)) ([ee28792](https://github.com/pokujs/react/commit/ee28792965b9cc9dacc8bee2fc96a5f84088f2d1))
- update package repository URL ([#12](https://github.com/pokujs/react/issues/12)) ([3da8523](https://github.com/pokujs/react/commit/3da85234d70a7ec846a48ea7b066bf82e50763bb))

### Performance Improvements

- replace manual fireEvent loop with shared wrapFireEventMethods ([#16](https://github.com/pokujs/react/issues/16)) ([1f86e4d](https://github.com/pokujs/react/commit/1f86e4db4d0e20dab72149131ddbb248d628c57d))

## [1.3.0](https://github.com/pokujs/react/compare/v1.2.1...v1.3.0) (2026-04-05)

### Features

- extract shared DOM/testing core to @pokujs/dom + benchmark suite ([#14](https://github.com/pokujs/react/issues/14)) ([cc60962](https://github.com/pokujs/react/commit/cc6096274a4b736d24031e5523668cf8320f956e))

### Bug Fixes

- add missing @pokujs/dom dependency and update to ^1.0.1 ([5b82a9a](https://github.com/pokujs/react/commit/5b82a9ab26cc187e6edd0a0d76d74acd01d6ba2a))

## [1.2.1](https://github.com/pokujs/react/compare/v1.2.0...v1.2.1) (2026-04-03)

### Bug Fixes

- update package repository URL ([#12](https://github.com/pokujs/react/issues/12)) ([3da8523](https://github.com/pokujs/react/commit/3da85234d70a7ec846a48ea7b066bf82e50763bb))

## [1.2.0](https://github.com/Lojhan/poku-react-testing/compare/v1.1.0...v1.2.0) (2026-04-01)

### Features

- refactor plugin internals and stabilize isolation:none ([#8](https://github.com/Lojhan/poku-react-testing/issues/8)) ([cd2d93d](https://github.com/Lojhan/poku-react-testing/commit/cd2d93d41f913c0a581663a8f9e261c2c6574f27))

## [1.1.0](https://github.com/Lojhan/poku-react-testing/compare/v1.0.1...v1.1.0) (2026-03-31)

### Features

- optimize react testing runtime and add prettier ([#6](https://github.com/Lojhan/poku-react-testing/issues/6)) ([424194b](https://github.com/Lojhan/poku-react-testing/commit/424194b2c5bdc5f8c3d3c7a41bc91b50d51dd38c))

## [1.0.1](https://github.com/Lojhan/poku-react-testing/compare/v1.0.0...v1.0.1) (2026-03-31)

### Bug Fixes

- add repository metadata required for npm provenance ([#4](https://github.com/Lojhan/poku-react-testing/issues/4)) ([f20b16a](https://github.com/Lojhan/poku-react-testing/commit/f20b16a9ab72bb957743c7739a926d0bfb851f68))

## 1.0.0 (2026-03-31)

### Bug Fixes

- clarify Deno compatibility guidance in README ([#2](https://github.com/Lojhan/poku-react-testing/issues/2)) ([ee28792](https://github.com/Lojhan/poku-react-testing/commit/ee28792965b9cc9dacc8bee2fc96a5f84088f2d1))
