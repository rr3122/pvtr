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
verifying it, creating a config, and locating results. They split the existing
[first validation run](https://privateerproj.com/tutorials/first-run/) into
smaller guided steps; they do not replace that canonical tutorial. The GitHub
repository plugin needs a GitHub token for an actual assessment. The prototype
explains the environment variable but does not request or store a token.

Run the content checks with `node --test docs/tour-prototype/lessons.test.mjs`.
The proposed next step is to test these pages with newcomers, then decide with
maintainers whether local copy-and-paste steps are enough or a container or
Codespace is worth the maintenance cost.
