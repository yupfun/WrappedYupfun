const { execSync } = require("child_process");
const fs = require("fs");

const runsList = [50, 100, 200, 300, 400, 500, 800, 1000, 1200, 1500];

for (const runs of runsList) {
  console.log(`\n=== Testing optimizer runs: ${runs} ===`);

  const config = `
require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: {
        enabled: true,
        runs: ${runs}
      },
      evmVersion: "paris"
    }
  },
  networks: {
    bsc: {
      url: process.env.BSC_RPC_URL || "",
      accounts: [process.env.BSC_PRIVATE_KEY || ""]
    }
  }
};
`;

  fs.writeFileSync("hardhat.config.js", config);

  try {
    execSync("npx hardhat clean", { stdio: "inherit" });
    execSync("npx hardhat compile --force", { stdio: "inherit" });
    execSync("npx hardhat run scripts/check-bytecode.js --network bsc", { stdio: "inherit" });
    
  } catch (err) {
    console.error(`❌ Error testing runs: ${runs}`);
  }
}
