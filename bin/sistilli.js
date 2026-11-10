#!/usr/bin/env node

/**
 * Sistilli CLI: Anthony Sistilli Portfolio Toolkit
 * Usage:
 *   npx sistilli audit [path]
 *   npx sistilli roast [path]
 *   npx sistilli stats
 */

const { spawn } = require("child_process")
const path = require("path")
const fs = require("fs")

const args = process.argv.slice(2)
const command = args[0] || "help"
const target = args[1] || "."

const repoRoot = path.resolve(__dirname, "..")

switch (command) {
  case "audit": {
    const scriptPath = path.join(repoRoot, "scripts", "audit.py")
    const proc = spawn("python3", [scriptPath, target], { stdio: "inherit" })
    proc.on("close", (code) => process.exit(code))
    break
  }

  case "stats": {
    const statsPath = path.join(repoRoot, "data", "scoring_statistics.json")
    if (fs.existsSync(statsPath)) {
      const stats = JSON.parse(fs.readFileSync(statsPath, "utf-8"))
      console.log("\n=== ANTHONY SISTILLI 230+ PORTFOLIO DATASET STATS ===")
      console.log(`Total Evaluated Portfolios: ${stats.total_evaluated}`)
      console.log(`Total Score Mean:           ${stats.total_score.mean} / 30.0`)
      console.log(`Total Score Median:         ${stats.total_score.median} / 30.0`)
      console.log(`Hireability Average:        ${stats.hireability.mean} / 10.0 (Bottleneck)`)
      console.log(`Aesthetic Average:          ${stats.aesthetic.mean} / 10.0`)
      console.log(`Creativity Average:         ${stats.creativity.mean} / 10.0`)
      console.log("\nTier Breakdown:")
      console.log(`  Tier S (27-30):           ${stats.tiers.tier_s_27_to_30} (${(stats.tiers.tier_s_27_to_30/stats.total_evaluated*100).toFixed(1)}%)`)
      console.log(`  Tier A (23-26.5):         ${stats.tiers.tier_a_23_to_26_5} (${(stats.tiers.tier_a_23_to_26_5/stats.total_evaluated*100).toFixed(1)}%)`)
      console.log(`  Tier B (18-22.5):         ${stats.tiers.tier_b_18_to_22_5} (${(stats.tiers.tier_b_18_to_22_5/stats.total_evaluated*100).toFixed(1)}%)`)
      console.log(`  Tier C (13-17.5):         ${stats.tiers.tier_c_13_to_17_5} (${(stats.tiers.tier_c_13_to_17_5/stats.total_evaluated*100).toFixed(1)}%)`)
      console.log(`  Tier F (<13):             ${stats.tiers.tier_f_below_13} (${(stats.tiers.tier_f_below_13/stats.total_evaluated*100).toFixed(1)}%)\n`)
    }
    break
  }

  case "roast": {
    console.log(`\n🔥 Simulating Anthony Sistilli Stream Roast on ${target}...`)
    const scriptPath = path.join(repoRoot, "scripts", "audit.py")
    const proc = spawn("python3", [scriptPath, target], { stdio: "inherit" })
    proc.on("close", (code) => {
      console.log("\n💡 Review Anthony's stream advice in skills/sistilli-roast/SKILL.md")
      process.exit(code)
    })
    break
  }

  default:
    console.log(`
Anthony Sistilli Portfolio Skills CLI

Commands:
  sistilli audit [dir]     Audit a local portfolio directory against the 30-point rubric
  sistilli roast [dir]     Simulate a live stream roast with deduction penalties
  sistilli stats           Display official 230+ portfolio dataset benchmark stats
  sistilli help            Show this help menu

Examples:
  npx sistilli audit .
  npx sistilli stats
  npx sistilli roast ~/Desktop/my-portfolio
    `)
    break
}
