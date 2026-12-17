# Tour of Privateer: first-run prototype

This is a small, static prototype for the **run plugins** half of the proposed
Tour of Privateer. It is intended for design review on a personal fork, not as
an upstream documentation change or a complete course. It teaches one idea per
page and lets a learner copy commands to a local terminal. It does not run code
in the browser or send configuration or tokens anywhere.

Start a local server from the repository root and open the printed address:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000/docs/tour-prototype/`.

The five pages cover checking the CLI, finding a plugin, installing and
verifying it, creating a config, and locating results. Commands and caveats are
based on the current [pvtr Quick Start](../../README.md#quick-start). The
GitHub repository plugin needs a GitHub token for an actual assessment; the
prototype explains where it belongs but does not request or store one.

Run the content checks with `node --test docs/tour-prototype/lessons.test.mjs`.
The proposed next step is to test these pages with newcomers, then decide with
maintainers whether local copy-and-paste steps are enough or a container or
Codespace is worth the maintenance cost.
