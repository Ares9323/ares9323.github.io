---
layout: doc
title: "UniversalAchievements Documentation"
theme: unreal
hero_title: UniversalAchievements
hero_sub: "Documentation"
crumbs:
  - {name: Home, url: /}
  - {name: Unreal, url: /unreal/}
  - {name: UniversalAchievements, url: /unreal/UniversalAchievements/}
  - {name: Documentation}
---
# Universal Achievements

One achievement API for **Steam**, **Epic Online Services** and **Google Play**. Your game calls `Unlock` or `AddProgress` with its own ids; the plugin saves the change locally, writes it to the store the game is running on, reads the store's states back at login and merges them. It works in C++ and Blueprint.

**Platforms:** Windows (Steam, EOS) and Android (Google Play). Unreal Engine 5.5 to 5.9.

---

## What it does

- **One id per achievement** in your code. Each store's own id (Steamworks API name, Epic achievement id, Google Play `Cgk...` id) is set once in a data asset.
- **Picks the store at startup.** On Android it uses Google Play. On desktop it uses EOS when the game was started from the Epic Games Launcher, Steam when Steam is running, and nothing otherwise (or EOS, if you allow it). A setting or a command line argument can force one.
- **Offline queue.** Every change is saved locally first. If the player is not logged in, or the store is not reachable, the change waits and is written at the next login or the next change.
- **Reads the store's states.** At login the plugin reads what the store already has and merges it: an unlock on either side wins, and the higher step count wins. `GetState` and `GetAllStates` return the merged result.
- **Incremental achievements.** Give an achievement a step count (for example "win 10 matches") and call `AddProgress`. Google Play receives the steps as they grow. Steam and EOS receive the unlock when the count is reached, and the count itself is kept locally.
- **Never goes backwards.** Progress only grows; an unlocked achievement stays unlocked.

The plugin does not link any store module. It talks to the engine's online subsystem interface, so your project enables only the stores it ships on.

---

## Installation

1. Install the plugin from Fab.
2. Open **Edit > Plugins**, search for **Universal Achievements**, enable it and restart the editor.
3. Enable the online subsystem of each store you ship on (see **Store setup** below).

## Setup

### 1. The achievement list

Create a data asset: **Content Browser > right click > Miscellaneous > Data Asset > UniversalAchievementDefinitions**. Add one entry per achievement:

| Field | Meaning |
|---|---|
| **Id** | The name your game uses in `Unlock` and `AddProgress`. |
| **Steam Id** | The achievement's API name in Steamworks. Empty: the Id is used. |
| **EOS Id** | The achievement id in the Epic Developer Portal. Empty: the Id is used. |
| **Google Play Id** | The id from the Google Play Console (`Cgk...`). Empty: the Id is used. |
| **Steps** | 0 or 1 for a single unlock. More than 1: the achievement counts progress and unlocks at this number. On Google Play create it as an incremental achievement with the same number of steps. |
| **Hidden** | For your own reference. Whether the store hides it is set in the store's portal. |

Data validation flags empty and duplicate ids.

### 2. Project Settings

**Edit > Project Settings > Plugins > Universal Achievements**

| Setting | Default | Meaning |
|---|---|---|
| **Definitions** | none | The data asset from step 1. |
| **Store** | Auto | Which store receives the achievements: Auto, None, Steam, EOS or Google Play. |
| **Auto Use EOS Outside Epic Launcher** | off | With Auto on desktop, use EOS even without the Epic Games Launcher when Steam is not running. |
| **Auto Login** | off | Log the player in to the store at startup when nobody is logged in. Leave it off when your game already logs in by itself (for example through an EOS party or session plugin). |
| **Save Slot Name** | UniversalAchievements | The save game slot that holds the local states and the queue. |

The command line argument `-UniversalAchievementsStore=Steam|EOS|GooglePlay|None` overrides the **Store** setting, which is handy for testing one store from the editor or a packaged build.

---

## Usage

The plugin is a **Game Instance Subsystem**: in Blueprint get **Universal Achievements Subsystem** from any node with a world context; in C++:

```cpp
#include "UniversalAchievementsSubsystem.h"

UUniversalAchievementsSubsystem* Achievements = GetGameInstance()->GetSubsystem<UUniversalAchievementsSubsystem>();
Achievements->Unlock(TEXT("FIRST_WIN"));
Achievements->AddProgress(TEXT("WIN_10"));      // +1 step
Achievements->SetProgress(TEXT("DELIVER_100"), 42);
```

| Function | What it does |
|---|---|
| **Unlock (Id)** | Unlocks the achievement. Nothing happens if it is already unlocked. |
| **Add Progress (Id, Delta = 1)** | Adds steps; the achievement unlocks when it reaches its Steps. On a single achievement any positive Delta unlocks it. |
| **Set Progress (Id, Steps)** | Sets the step count. A lower value than the current one is ignored. |
| **Get State (Id)** | Unlocked, current steps, required steps, progress from 0 to 1, and whether the store already has it. |
| **Get All States** | The same for every achievement in the list. |
| **Query** | Reads the store's states again and merges them. |
| **Get Active Store** | The store in use after Auto was resolved. |
| **Reset All** | Development builds only: clears the local states and asks the store to reset. Steam resets from the game; EOS and Google Play reset from their portals. |

| Event | When it fires |
|---|---|
| **On Achievement Unlocked (Id)** | The game unlocked an achievement through Unlock, Add Progress or Set Progress. An unlock read from the store at login does not fire it. |
| **On Achievement Progress (Id, Progress)** | The step count of an incremental achievement grew. |
| **On Queried (Success)** | A read of the store's states ended. |

Unknown ids are logged as warnings under `LogUniversalAchievements` and ignored.

---

## Store setup

The plugin uses the engine's online subsystems. Each store needs its own plugin enabled and configured in your project; the engine documentation for each one covers the details.

### Steam

1. Enable **Online Subsystem Steam**.
2. Configure it in `DefaultEngine.ini` (`[OnlineSubsystemSteam]` with `bEnabled=true` and your `SteamDevAppId`).
3. Create the achievements in Steamworks (**Stats & Achievements > Achievements**), publish the changes, and copy each API name into **Steam Id**.

Steam refuses writes until the achievements were read once; the plugin waits for that read and then writes the queue.

### Epic Online Services

1. Enable **Online Subsystem EOS** and configure the artifact in **Project Settings > Plugins > Epic Online Services**.
2. Create the achievements in the Epic Developer Portal (**Game Services > Achievements**) and copy each id into **EOS Id**.

EOS achievements need a logged in EOS user. If your game does not log in by itself, turn on **Auto Login**.

### Google Play

1. Enable **Online Subsystem Google Play** and set up Play Games Services for the Android target (**Project Settings > Platforms > Android > Google Play Services**).
2. Create the achievements in the Google Play Console (**Play Games Services > Achievements**). Make the ones with Steps incremental, with the same number of steps.
3. Copy each `Cgk...` id into **Google Play Id**.

---

## Notes

- Progress of an incremental achievement on Steam and EOS lives in the local save slot. If you also want it to follow the player between machines, sync that slot with the store's cloud save (for example with **Universal Cloud Saves**).
- A store that does not know an id logs a warning at login: check the id and that the achievement was published.
- A failed write stays queued and is retried at the next change or login.
