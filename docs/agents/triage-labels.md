# Triage Labels

The skills speak in terms of five canonical triage roles. This file maps those roles to the actual label strings used in this repo's issue tracker.

Each role is a state: it says what an issue needs next, and an issue has one at a time. `in-progress` is a claim: it says that an agent run is working on the issue. It is not a sixth state.

| Label in mattpocock/skills | Label in our tracker | Meaning                                  |
| -------------------------- | -------------------- | ---------------------------------------- |
| `needs-triage`             | `needs-triage`       | Maintainer needs to evaluate this issue  |
| `needs-info`               | `needs-info`         | Waiting on reporter for more information |
| `ready-for-agent`          | `ready-for-agent`    | Fully specified, ready for an agent run  |
| `ready-for-human`          | `ready-for-human`    | Needs a person to do the work            |
| `wontfix`                  | `wontfix`            | Will not be actioned                     |
| (none)                     | `in-progress`        | Claimed by an agent run                  |

When a skill mentions a role (e.g. "apply the AFK-ready triage label"), use the corresponding label string from this table (here, `ready-for-agent`).

Edit the "Label in our tracker" column to match whatever vocabulary you actually use.
