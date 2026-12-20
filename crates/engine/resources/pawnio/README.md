# PawnIO modules

Signed [PawnIO](https://pawnio.eu/) modules, embedded in the executable with `include_bytes!`
(`crates/engine/src/pawnio/mod.rs`). They only read the CPU temperature; the driver itself is not
bundled, the user installs it with `winget install --id namazso.PawnIO`.

| File | Use | SHA-256 |
|---|---|---|
| `AMDFamily17.bin` | AMD families 17h to 1Ah (Zen 1 to Zen 5): `ioctl_read_smn`, register `0x00059800` (Tctl) | `dae74615761b78bdf064dfb3e136252ddcc6fc727d88f14738d0e5800d427a91` |
| `IntelMSR.bin` | Intel: `ioctl_read_msr`, MSR `0x1A2` (TjMax) and `0x1B1` (package temperature) | `d6ed85d65ab17a22f813ef98207d6d537155ee2ded5976a21cb48413c9b92e5f` |

- **Origin:** release `0.2.11` of [namazso/PawnIO.Modules](https://github.com/namazso/PawnIO.Modules),
  published 2026-08-30. Downloaded archive:
  <https://github.com/namazso/PawnIO.Modules/releases/download/0.2.11/release_0_2_11.zip>
  (SHA-256 `43608cb89bc84247fef1368a139013f7d043e17db6d6c8dfc9b46bf0905a81f4`). Both `.bin` files were
  copied from that zip unmodified.
- **Source code:** `AMDFamily17.p` and `IntelMSR.p` at tag
  [`0.2.11`](https://github.com/namazso/PawnIO.Modules/tree/0.2.11).
- **License:** GNU LGPL 2.1 or later (`SPDX-License-Identifier: LGPL-2.1-or-later`), text at
  <https://github.com/namazso/PawnIO.Modules/blob/0.2.11/COPYING>.

To update: download the new release into an empty folder, copy only these two files and update this
table (version, URL and hashes).
