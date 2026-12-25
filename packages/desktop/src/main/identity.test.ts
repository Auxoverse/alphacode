import { expect, test } from "bun:test"
import { isCollidingDevShortcut, resolveIdentity } from "./identity"

test.each([
  {
    channel: "dev",
    packaged: true,
    appName: "AlphaCode Dev",
    appID: "ai.alphacode.desktop.dev",
    appUserModelID: "ai.alphacode.desktop.dev",
  },
  {
    channel: "beta",
    packaged: true,
    appName: "AlphaCode Beta",
    appID: "ai.alphacode.desktop.beta",
    appUserModelID: "ai.alphacode.desktop.beta",
  },
  {
    channel: "prod",
    packaged: true,
    appName: "AlphaCode",
    appID: "ai.alphacode.desktop",
    appUserModelID: "ai.alphacode.desktop",
  },
  {
    channel: "local",
    packaged: false,
    appName: "AlphaCode Dev",
    appID: "ai.alphacode.desktop.dev",
    appUserModelID: "ai.alphacode.desktop.local",
  },
  {
    channel: "dev",
    packaged: false,
    appName: "AlphaCode Dev",
    appID: "ai.alphacode.desktop.dev",
    appUserModelID: "ai.alphacode.desktop.local",
  },
] as const)(
  "identity for $channel (packaged=$packaged) isolates unpackaged AUMID from installed channels",
  ({ channel, packaged, appName, appID, appUserModelID }) => {
    expect(resolveIdentity(channel, packaged)).toEqual({ appName, appID, appUserModelID })
  },
)

const installedExe = "C:\\Users\\user\\AppData\\Local\\Programs\\ai.alphacode.desktop.dev\\AlphaCode Dev.exe"

const devElectron = "D:\\repo\\node_modules\\electron\\dist\\electron.exe"

test.each([
  {
    name: "unpackaged Electron.lnk claiming the installed dev AUMID",
    shortcut: { appUserModelId: "ai.alphacode.desktop.dev", target: devElectron },
    expected: true,
  },
  {
    name: "case-insensitive AUMID match",
    shortcut: { appUserModelId: "AI.AlphaCode.Desktop.Dev", target: devElectron },
    expected: true,
  },
  {
    name: "unpackaged Electron.lnk with the isolated local AUMID",
    shortcut: { appUserModelId: "ai.alphacode.desktop.local", target: devElectron },
    expected: false,
  },
  {
    name: "unrelated app shortcut",
    shortcut: { appUserModelId: "com.example.other", target: devElectron },
    expected: false,
  },
  {
    name: "shortcut without an AUMID",
    shortcut: { target: devElectron },
    expected: false,
  },
  {
    name: "shortcut targeting the installed executable itself",
    shortcut: { appUserModelId: "ai.alphacode.desktop.dev", target: installedExe.toLowerCase() },
    expected: false,
  },
])("isCollidingDevShortcut returns $expected for $name", ({ shortcut, expected }) => {
  expect(isCollidingDevShortcut(shortcut, "ai.alphacode.desktop.dev", installedExe)).toBe(expected)
})
