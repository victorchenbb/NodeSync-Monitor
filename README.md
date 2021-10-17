# NodeSync Monitor

A small personal tool to keep an eye on multiple blockchain node endpoints and how far behind they are from a reference source.

The goal of this project is to experiment with:
- basic HTTP polling in Node.js
- simple alert thresholds for lag
- a lightweight JSON configuration format

This is not meant to be production grade software. It is just a hobby project, mainly for learning and for getting a feel of how my own nodes behave over time.

## Rough idea

- You maintain a `nodes.json` file listing the endpoints you care about.
- The script periodically fetches the latest block height for each node and a reference endpoint (or uses mock values while experimenting).
- It prints a small table to the console, highlighting nodes that fall behind by more than a configured threshold.

Later on, I might:
- add a basic log file
- add a simple email or webhook notification
- clean up the CLI arguments and configuration handling

## Usage

At the moment this is a tiny Node script:

- copy `nodes.example.json` to `nodes.json`
- adjust the endpoints to whatever you want to monitor

Then run:

```bash
npm install
npm start
```

You can also pass an explicit config file:

```bash
node src/index.js ./my-nodes.json
```

The monitor prints a compact view every `pollIntervalSeconds`. If the reference and node height endpoints expose a `height` field in their JSON response, the lag column will show how many blocks each node is behind.

