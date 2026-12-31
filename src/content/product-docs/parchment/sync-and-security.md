---
title: Sync and security
description: Pair devices on a local network, review conflicting edits, and protect each workspace copy with its own password.
order: 9
---

## Pair two devices

Use the same build of Parchment on each device, including the desktop sync helper (`parchmentd`). Update all devices together. Older builds can’t connect to the shared sync port.

Connect both devices to the same trusted local network. Keep them in front of you while pairing. During discovery, other devices on the network can see your device name.

1. Unlock Parchment on both devices and leave **Settings → LAN sync** open. Check each device’s name. Use the pencil to rename one if the names match.
2. On the device with the workspace to share, find the other one under **Nearby devices** and choose **Connect**.
3. Choose **Accept** on the receiving device, then **Confirm** on the sharing device. Requests expire after 60 seconds. Decline any request you didn’t start.
4. On the receiving device, check the workspace name. Turn on **Protect this copy with a password** if you want to encrypt it here. Each device keeps its own password settings.
5. Choose **Keep separate → Create linked copy** to leave your current notebook private. If you also want to share its contents, follow the [merge steps](#merge-a-notebook-when-joining) instead.

![LAN sync on the Kitchen laptop showing Recipe tablet under Nearby devices and a Connect button.](/images/products/parchment/features/sync.webp)

Close **LAN sync** to stop looking for new devices. Linked devices can still find one another. Each can edit the workspace and invite others. A new device receives the workspace’s sync history, which can include deleted content.

### Merge a notebook when joining

Choose **Merge → Review merge** on the receiving device. Check what you’re about to share with **all linked devices**, including any that join later. Tick the confirmation box and choose **Merge and sync**.

This copies the current notebook once. Pages with matching titles stay separate. Links and favorites follow the copies. Imported automation rules start paused. Trash, private chats and page history stay behind. You can still open the original notebook separately. Future edits sync only in the linked copy.

### If the devices can’t connect

Check that your Wi-Fi allows devices to reach one another. Discovery uses local multicast on **UDP 35981**. Pairing and sync use **TCP 35981**, even with several workspaces open. If another app is using the port, free it and retry.

On Windows, check that both `parchment.exe` and `parchmentd.exe` can use your local network. Setup leaves the firewall unchanged. On NixOS, see the [firewall option](#start-the-linux-sync-service).

### Disconnect a device

To stop sharing with another device, find it under **Linked devices** and choose **⋯ → Remove device… → Revoke access**. Other devices stop syncing with it as they receive the change. The removed device keeps data it already received.

To unlink just the copy in front of you, choose **Disconnect this device… → Disconnect**. Your local notes stay in place and the remaining devices stay paired.

## Sync in the background

**Automatic sync** exchanges saved edits while the linked workspace is open. Choose **Sync now** to check immediately. You can edit offline and catch up later. A tablet can pick up edits from your phone in the morning and pass them to your laptop that evening, even if your phone is off by then.

To keep syncing while the editor is closed, turn on **Sync in background** for that workspace on each device.

- On **Linux**, keep the computer awake and [start the sync service](#start-the-linux-sync-service) for your account.
- On **Windows**, `parchmentd.exe` runs in the background while you’re signed in. Setup registers the helper at sign-in on every installation and upgrade. Signing out stops it.
- On **Android**, checks run over Wi-Fi or Ethernet at most once every 15 minutes. Android may delay them. Choose **Keep syncing for 1 hour** to keep the device available for that hour.

Sync traffic is encrypted. Locked copies can exchange changes. Unlock to merge them. Private chats, page history, and unlock methods stay on each device.

### Start the Linux sync service

After installing a DEB or RPM, start the service as your regular user. The second command also starts it at future sign-ins.

```sh
systemctl --user daemon-reload
systemctl --user enable --now parchmentd.service
systemctl --user status parchmentd.service
```

Before removing the package, run `systemctl --user disable --now parchmentd.service`.

With Parchment available as `inputs.parchment`, import `inputs.parchment.nixosModules.parchment` on NixOS or `inputs.parchment.homeManagerModules.parchment` in Home Manager and set `services.parchment.enable = true;`. The NixOS module also accepts `services.parchment.users` to limit the service to specific accounts. Each person still chooses which notebooks to sync.

The NixOS module leaves the firewall unchanged by default. Set `services.parchment.openFirewall = true;` to open UDP and TCP 35981 on **all interfaces**. If Home Manager already manages Parchment, import the NixOS module in your system configuration and set only the firewall option there. Home Manager can’t change the system firewall.

## Resolve conflicts

Edits to separate blocks or cells merge automatically. If sync pauses, open **Settings → LAN sync → Review changes**. Choose **Version A** or **Version B** for each conflict, then **Apply and sync**.

In **Choose one workspace**, selecting **Use selected copy** discards any edits that exist only in the other copy. Choose **Review later** if you want to make [backups](/parchment/docs/files-and-backups/) first.

## Lock and unlock

New workspaces start without a password. Choose **Settings → Security → Set password** to encrypt this device’s copy. **There is no password reset.** Keep the password even if you add a six-digit PIN or, on Linux, a FIDO2 security key with `hmac-secret` support.

Choose **Lock workspace** or press **Ctrl+Shift+L**. The default idle timeout is five minutes. Choose **Use password** if quick unlock is unavailable. Changing the password resets quick unlock on this device.

To open another notebook from the lock screen, choose **Switch workspace**. The first workspace stays locked.

To hide a notebook’s name before anyone unlocks it, turn on **Settings → Workspace → Hide name when locked**. On this device, the switcher will show **Locked workspace** in its place.
