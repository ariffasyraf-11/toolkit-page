# Roadmap
Each phase uses a distinct branch and PR; main remains unchanged during development.
| Phase | Branch | Scope |
| --- | --- | --- |
| 1 | feature/phase-1-project-foundation | Static scaffold, directory, CI, docs |
| 2 | feature/phase-2-text-tools | Word counter, case converter, text cleaner |
| 3 | feature/phase-3-data-tools | JSON formatter, CSV viewer, CSV to JSON |
| 4 | feature/phase-4-generators | QR code, password, UUID |
| 5 | feature/phase-5-developer-tools | Base64, URL encoding, SHA hashes |
| 6 | feature/phase-6-user-experience | Favorites, recent tools, theme, accessibility |
| 7 | feature/phase-7-public-release | SEO, privacy, tests, deployment |
| 8 | feature/phase-8-extended-tools | Additional utilities after scope review |

Phases 1–6 merged after CI. Phase 7 RC merged after workflow #14 passed; final release acceptance remains separate. See [RELEASE.md](RELEASE.md).

| Milestone | Scope | Status |
| --- | --- | --- |
| 7 RC | Validated public release candidate | Merged (PR #7) |
| 7.1 | Dependency and CI modernization | Merged (PR #8) |
| 7.2 | Licensing and distribution compliance | Merged (PR #9; workflow #25) |
| 7.3A | Utility reliability, edge cases and privacy/security regression | Merged (PR #10; workflow #30) |
| 7.3B | Cross-browser, mobile and accessibility regression | Merged (PR #11; workflows #33 retry and #34) |
| 7.3C | Hosting, SEO, headers and performance readiness | Repository baseline #36 passed; Pages origin confirmed by owner; live verification and current-head CI outstanding |
| 7.4 | Final approval, version/changelog and official release tag | Outstanding |
| 8 | Extended utilities | Planned; scope review required |

Use separate follow-up branches and reviewed pull requests. RC deployment does not constitute final acceptance.
