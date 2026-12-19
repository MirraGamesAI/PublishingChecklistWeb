### Example Games Fact Check

- Audit Date: 2026-12-19
- Target Input: `Checklists/English/Platforms/example-games.md`
- Context Scope: Unity WebGL game published on Example Games
- Confidence Score: 60/100 (Remediation Required)
- Step Status: Remediation Applied

### Claim Verification Ledger

| ID | Claim | Verdict | Model / ID Match | Trust Tier | Evidence and Source |
| --- | --- | --- | --- | --- | --- |
| `C1` | The initial download is 50 MB or less. | `Contradicted` | `Exact Match` | `Tier 1` | [Technical requirements](https://docs.example.com/requirements/technical/), section File size: the initial download must not exceed 50 MB. |
| `C2` | The game is playable within 20 seconds. | `Verified` | `Exact Match` | `Tier 1` | [Technical requirements](https://docs.example.com/requirements/technical/), section Loading: gameplay should start within 20 seconds. |
| `C3` | Loading time is measured on the first load. | `Verified` | `Exact Match` | `Tier 1` | [SDK guide](https://docs.example.com/sdk/), section Loading events: the timer covers the first load. |
| `C4` | Purchases go through the platform SDK. | `Verified` | `Exact Match` | `Tier 1` | [SDK guide](https://docs.example.com/sdk/), section Purchases: other payment methods are not allowed. |
| `C5` | Review takes about 5 working days. | `Verified` | `Exact Match` | `Tier 1` | [Submission](https://docs.example.com/submit/) (login required), section Review: about 5 working days. |

### Checklist Mapping

| Item | Claims |
| --- | --- |
| `A1` | `C1` |
| `A2` | `C2`, `C3` |
| `B1` | `C4` |
| `Fact 1` | `C5` |

### Manual Download Queue

None.

### Proposed Source Refinements

1. Replace the 50 MB value of `C1` with the value the source states.
