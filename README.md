<p align="center"><img src="docs/lamplighter/logo-512.png" width="112" height="112" alt="Lamplighter logo"></p>

<h1 align="center">markdown-it, after a night with Lamplighter</h1>

<p align="center"><a href="https://sonarcloud.io/summary/new_code?id=aimanmalib_lamplighter-markdown-it"><img src="https://sonarcloud.io/api/project_badges/measure?project=aimanmalib_lamplighter-markdown-it&amp;metric=alert_status" alt="SonarQube quality gate of this mirror"></a> <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-12261F" alt="Licence: MIT"></a></p>

<p align="center"><b>The repository a crew of agents worked on overnight, with every fix, test and refusal left in place.</b><br>
<a href="https://github.com/aimanmalib/lamplighter#try-to-break-it"><b>offline demo of the crew</b></a> · <a href="https://github.com/aimanmalib/lamplighter-markdown-it/pulls?q=is%3Apr+is%3Amerged">merged pull requests</a> · <a href="#run-it">run it</a> · <a href="#limits">limits</a><br>
Built in Malaysia by <a href="https://aimanmalib.com">Aiman Malib</a></p>

In one night of 6 hours the crew merged 38 fixes here, and SonarQube confirmed all 38 issues closed.

<p align="center"><img src="docs/lamplighter/night-1-desktop.png" width="838" alt="Morning report of night-1: a street with one lamp for each of 43 issues, 38 lit for merged fixes, 2 dark for skipped issues, 3 flags for issues that need a person, and 3 gaps where the crew was killed"></p>

> **This is a mirror, not the project.** It is a copy of [markdown-it/markdown-it](https://github.com/markdown-it/markdown-it) at commit `eafcdc02e8ec3a3078164285a2e47d66465206c3` (version 15.2.0, MIT licence, history kept). It is the working repository of the [Lamplighter](https://github.com/aimanmalib/lamplighter) night crew for the [Night Shift](https://www.wemakedevs.org/hackathons/nightshift) hackathon. Nothing here is sent upstream. For the library itself, use the original.

## What happened here

Lamplighter takes small SonarQube issues, one at a time. For each issue it first writes a pin test, which records what the code does today. Then it writes the fix. The fix is merged only if the pin passes before and after, the full test suite passes, and the SonarQube quality gate is green for exactly the commit being merged.

The night is called `night-1`. It ran from 19:01 on 22 December 2026 to 01:03 on 23 December (UTC+8), and nobody touched it. The crew was killed three times on purpose and carried on each time without repeating finished work.

The 38 fixes are in the [merged pull requests](https://github.com/aimanmalib/lamplighter-markdown-it/pulls?q=is%3Apr+is%3Amerged), and the [recorded night](https://github.com/aimanmalib/lamplighter/tree/main/runs/2026-12-22-night-1) has the journal, the run log and the online check.

| `night-1` | Count |
| --- | --- |
| Issues picked up | 43 |
| Fixes merged | 38 |
| Issues SonarQube then closed | 38 |
| Skipped, with a reason | 2 |
| Left for a person | 3 |
| Open issues, before and after | 274 to 235 |

Nine more fixes were merged earlier the same day, in a first live test and in rehearsals. That makes 47 merged pull requests in total.

<p align="center"><img src="docs/lamplighter/night-1-mobile.png" width="300" alt="The same morning report on a phone"></p>

## Where to look

- **One fix from start to end:** [pull request 51](https://github.com/aimanmalib/lamplighter-markdown-it/pull/51) removes a duplicated branch in `src/renderer.ts` and adds the pin test for it.
- **The crew saying no:** pull requests [24](https://github.com/aimanmalib/lamplighter-markdown-it/pull/24) and [32](https://github.com/aimanmalib/lamplighter-markdown-it/pull/32) passed the tests, but the SonarQube gate was red. The crew did not merge them. They are still open for a person to decide.
- **All pin tests:** the 47 files named `lamplighter-*.test.mjs` in [`test/markdown-it`](test/markdown-it).
- **The issues that are left:** the [SonarQube project](https://sonarcloud.io/project/overview?id=aimanmalib_lamplighter-markdown-it) of this mirror.
- **How the crew decides:** the [Lamplighter repository](https://github.com/aimanmalib/lamplighter) has the code, the rules and the record of each decision.

## Run it

You need Git and Node.js 22.

```sh
git clone https://github.com/aimanmalib/lamplighter-markdown-it
cd lamplighter-markdown-it
npm ci
npm test
```

To see only what the crew changed in the library:

```sh
git diff eafcdc0 HEAD -- src
```

## Tests

The crew changed 20 files in `src`: 55 lines added and 63 removed. It added 47 test files and edited none of the existing tests.

You can check that the pin tests describe the original library, not only the changed one. Put the original source back and run them:

```sh
git checkout eafcdc0 -- src
node --test test/markdown-it/lamplighter-*.test.mjs
git checkout HEAD -- src
```

On 23 December 2026 all 194 checks in these files passed on the original source and on the changed source. The full suite, `npm test`, passed on the changed source on the same day.

## Limits

- **Small fixes only.** The crew works from a list of allowed rules. The 235 open issues are mostly rules it must leave to a person, because a fix could change what the library does.
- **A pin test is not a proof.** It shows that the checked cases give the same result before and after. It cannot show that for every possible input.
- **The speed tests can fail on a busy machine.** They have a time limit and also fail now and then on unchanged code. The crew runs a red suite again on the same commit and writes that down.
- **This copy does not follow upstream.** It stays at version 15.2.0 and gets no later fixes. Do not install it in a product.

## Other tools used

[Tirion](https://github.com/tirioncode/tirion) wrote the pin tests and the fixes; its session numbers are in the commit messages. The crew's agents run on [Omega](https://github.com/future-agi/omega), and SonarQube finds the issues and checks each fix. Claude Code wrote the task briefs that Tirion followed to build the crew, and this top part of the README.

## Licence

markdown-it is by Vitaly Puzrin and Alex Kocharin, under the [MIT licence](LICENSE). The crew's changes in this mirror are under the same licence.

---

The upstream README follows, unchanged.

# markdown-it

[![CI](https://github.com/markdown-it/markdown-it/actions/workflows/ci.yml/badge.svg)](https://github.com/markdown-it/markdown-it/actions/workflows/ci.yml)
[![NPM version](https://img.shields.io/npm/v/markdown-it.svg?style=flat)](https://www.npmjs.org/package/markdown-it)
[![Coverage Status](https://coveralls.io/repos/markdown-it/markdown-it/badge.svg?branch=master&service=github)](https://coveralls.io/github/markdown-it/markdown-it?branch=master)

> Markdown parser done right. Fast and easy to extend.

__[Live demo](https://markdown-it.github.io)__

- Follows the [CommonMark spec](http://spec.commonmark.org/) + adds syntax extensions & sugar (URL autolinking, typographer).
- Configurable syntax! You can add new rules and even replace existing ones.
- High speed.
- Safe by default.
- Community-written __[plugins](https://www.npmjs.org/browse/keyword/markdown-it-plugin)__
  and [other packages](https://www.npmjs.org/browse/keyword/markdown-it) on npm.


> [!NOTE]
> If you are upgrading to v15, see the [migration guide](docs/migration/migration_v15.md).

### [Documentation >>](https://markdown-it.github.io/markdown-it/)


##### Install (node.js):

```bash
npm install markdown-it
```

For a quick look at `dist/` folder contents, see <https://unpkg.com/markdown-it/>.
For browser you can use unpkg.com, esm.sh or any other CDN, which mirror npm
registry.


##### Usage

```js
import MarkdownIt from 'markdown-it'
const md = new MarkdownIt()
const result = md.render('# markdown-it rulezz!')
```

[More usage examples](docs/usage.md).
