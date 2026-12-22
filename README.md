# OMP Queue

A [BB](https://getbb.app/) plugin that queues follow-up messages without interrupting the running agent.

## Install

Install [**OMP Queue** from BB Community](https://getbb.app/marketplace/omp-queue), or install the tagged version directly from GitHub with the BB CLI:

```sh
bb plugin install 'git:https://github.com/Ti-webdev/bb-plugin-omp-queue.git@v0.1.0'
```

Requires BB 0.52 or later. No separate account or keyboard utility is needed.

## Usage

With the composer focused in an existing thread, press **Ctrl+Q** (not **⌘Q** on macOS), or start your message with `->` or `=>` and press **Enter**. For example, `-> Run the regression tests` queues `Run the regression tests` without the prefix.

Version `0.1.0` also adds **Add to queue** to BB’s send menu. It queues the same follow-up as BB’s built-in **Queue** action and strips a leading `->` or `=>`.

If the agent is running, the message waits in BB’s queue, where you can edit it before it runs. If the agent is idle, the message starts a turn immediately. This queues a follow-up, not a send at a scheduled time.

![Queue a follow-up with an arrow prefix](screenshots/prefix.png)
