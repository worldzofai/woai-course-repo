import { Plugin } from "@opencode/plugin"
import { execFile } from "node:child_process"
import { promisify } from "node:util"

const run = promisify(execFile)

export default Plugin.define({
  id: "notes.test-gate",
  async setup(ctx) {
    await ctx.tool.hook("execute.before", async (event) => {
      if (event.tool !== "shell") return
      const input = event.input as { command?: string; workdir?: string }
      if (!/\bgit\s+commit\b/.test(input.command ?? "")) return

      const cwd = input.workdir ?? ctx.location.directory
      try {
        await run("npm test", { cwd, timeout: 300_000, shell: true })
      } catch (error) {
        const e = error as { stdout?: string; stderr?: string }
        const tail = `${e.stdout ?? ""}${e.stderr ?? ""}`.slice(-2000)
        throw new Error(
          `test-gate: npm test fails, so this commit is blocked. Fix the failing tests, run npm test, then commit again.\n\n${tail}`,
        )
      }
    })
  },
})
