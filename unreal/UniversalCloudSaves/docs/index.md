---
layout: doc
title: "UniversalCloudSaves Documentation"
theme: unreal
hero_title: UniversalCloudSaves
hero_sub: "Documentation"
crumbs:
  - {name: Home, url: /}
  - {name: Unreal, url: /unreal/}
  - {name: UniversalCloudSaves, url: /unreal/UniversalCloudSaves/}
  - {name: Documentation}
---
# Universal Cloud Saves

Keeps your save game slots in each store's cloud: **Google Play Saved Games** on Android, **Steam** and **Epic** cloud on desktop. Your game keeps saving with `SaveGameToSlot` as it does today; the plugin sends the slot to the cloud, brings back a newer copy saved on another device, and settles conflicts. It works in C++ and Blueprint.

**Platforms:** Windows and Android. Unreal Engine 5.5 to 5.9.

---

## What it does

- **Syncs whole slots.** Any `USaveGame` slot works: the plugin moves the slot's bytes and never needs to know what is inside.
- **Reads before it writes.** Every sync reads the cloud copy first and compares both sides with what they held at the last sync. The side that changed is copied over the other one, so a push never overwrites a newer save made on another device.
- **Settles conflicts.** When the slot changed on this device and in the cloud since the last sync, a policy picks the winner: the newest save, always the cloud, or always the local one. In C++ you can merge the two versions yourself instead.
- **Retries by itself.** A sync that fails (no network, nobody logged in) is tried again at login and when the app comes back to the foreground.
- **One backend per platform.** Auto picks Google Play on Android and the store's own cloud on desktop; a setting or a command line argument can force another.

## Backends

| Backend | Where the slots go | Code in your game |
|---|---|---|
| **Store Managed** | Steam Auto-Cloud or the Epic Games Launcher's cloud saves. The store copies the save files by itself, before the game starts and after it quits. | None: the plugin does nothing. Set it up in the store (see below). |
| **User Cloud** | Steam Remote Storage or EOS Player Data Storage, through the engine's `IOnlineUserCloud`. | The player must be logged in to that online subsystem. |
| **Google Play** | Play Games Saved Games (one snapshot per slot). | The player must be signed in to Play Games (the engine's Google Play subsystem signs in at startup). |
| **None** | Nowhere: the slots stay on the device. | |

**Auto** means Google Play on Android and Store Managed on desktop.

---

## Installation

1. Install the plugin from Fab.
2. Open **Edit > Plugins**, search for **Universal Cloud Saves**, enable it and restart the editor.

## Settings

**Edit > Project Settings > Plugins > Universal Cloud Saves**

| Setting | Default | Meaning |
|---|---|---|
| **Slots** | empty | The slot names to keep in the cloud (the names you pass to Save Game to Slot). |
| **Sync On Startup** | on | Sync every slot when the game starts. Load your slots after **On Sync Finished**. |
| **Backend** | Auto | Auto, None, Store Managed, User Cloud or Google Play. |
| **User Cloud Subsystem** | empty | With User Cloud: the online subsystem to use (`Steam`, `EOS`). Empty: the default platform service. |
| **Conflict Policy** | Newest Wins | Who wins when both sides changed since the last sync: Newest Wins, Prefer Cloud or Prefer Local. |

The command line argument `-UniversalCloudSavesBackend=None|StoreManaged|UserCloud|GooglePlay` overrides the **Backend** setting.

---

## Usage

The plugin is a **Game Instance Subsystem**: in Blueprint get **Universal Cloud Saves Subsystem**; in C++:

```cpp
#include "UniversalCloudSavesSubsystem.h"

UUniversalCloudSavesSubsystem* CloudSaves = GetGameInstance()->GetSubsystem<UUniversalCloudSavesSubsystem>();

// Save locally and send to the cloud in one call:
CloudSaves->SaveGameToSlot(MySaveGame, TEXT("Profile"));

// Or keep your own save code and push afterwards:
UGameplayStatics::SaveGameToSlot(MySaveGame, TEXT("Profile"), 0);
CloudSaves->Push(TEXT("Profile"));
```

| Function | What it does |
|---|---|
| **Save Game to Slot (Object, Slot)** | Saves the object on this device, then sends the slot to the cloud. Returns the result of the local save. |
| **Push (Slot)** | Sends the slot after your game saved it. Nothing is sent if it did not change since the last sync. |
| **Sync (Slot)** | Syncs one slot in whichever direction is needed. |
| **Sync All** | Syncs every slot in **Slots**. |
| **Get Active Backend** | The backend in use after Auto was resolved. |
| **Is Syncing** | True while a slot is being synced or waits for its turn. |

| Event | When it fires |
|---|---|
| **On Slot Synced (Slot, Result)** | One slot finished. **Downloaded** means the slot on this device was replaced by the cloud copy: load it again. The other results are Uploaded, Up To Date, Skipped (None and Store Managed) and Failed (tried again later). |
| **On Sync Finished (All Succeeded)** | Every queued slot finished. |

### Loading at startup

With **Sync On Startup** on, wait for **On Sync Finished** before loading your slots, so the game starts from the newest copy. If a sync finishes later (the player signed in late), reload the slot when **On Slot Synced** reports **Downloaded**.

### Merging conflicts in C++

```cpp
CloudSaves->SetConflictResolver([](const FString& Slot, const TArray<uint8>& Local, const TArray<uint8>& Cloud)
{
	UMySave* A = Cast<UMySave>(UGameplayStatics::LoadGameFromMemory(Local));
	UMySave* B = Cast<UMySave>(UGameplayStatics::LoadGameFromMemory(Cloud));
	A->Coins = FMath::Max(A->Coins, B->Coins);
	A->OwnedItems.Append(B->OwnedItems);

	TArray<uint8> Merged;
	UGameplayStatics::SaveGameToMemory(A, Merged);
	return Merged;
});
```

The merged bytes are written on this device and sent to the cloud, and **On Slot Synced** reports **Downloaded** so the game reloads them.

---

## Store setup

### Steam (Store Managed)

In Steamworks, **App Admin > Steam Cloud**:

1. Set the byte quota per user and the number of files per user (1 MB and 10 files are plenty for most games).
2. Under **Root Overrides / Auto-Cloud**, add a path: Root `WinAppDataLocal`, Subdirectory `<YourProject>/Saved/SaveGames`, Pattern `*.sav`, not recursive.
3. Publish the changes.

The cloud works only when the game is launched from Steam. Test it with the same account on two machines.

### Epic Games Store (Store Managed)

Cloud saves through the Epic Games Launcher are set up by Epic for your product: ask your Epic contact to enable them on the save folder above. If that is not available, use **User Cloud** with `EOS` (Player Data Storage, enabled in the Epic Developer Portal) instead.

### Steam or EOS (User Cloud)

1. Enable the online subsystem (**Online Subsystem Steam** or **Online Subsystem EOS**) and configure it.
2. Set **Backend** to User Cloud and **User Cloud Subsystem** to `Steam` or `EOS`.
3. For EOS, enable Player Data Storage in the Developer Portal.

### Google Play

1. Enable **Online Subsystem Google Play** and **Enable Google Play Support** in **Project Settings > Platforms > Android**, with your Games App ID.
2. In the Google Play Console, open **Play Games Services > Configuration** and turn on **Saved Games**.
3. Test with an account listed as a tester, on an internal test track.

Each slot becomes a snapshot named `<Slot>.ucs`.

---

## Notes

- Cloud copies written by the plugin carry a small header with the save time. A cloud file not written by the plugin is replaced at the next sync.
- The plugin keeps its own bookkeeping in the slot `UniversalCloudSaves`, which never leaves the device.
- **Newest Wins** compares the clocks of two devices: a device with a wrong clock can lose or win a conflict it should not.
