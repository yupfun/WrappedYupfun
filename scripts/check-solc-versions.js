const fs = require("fs");
const { execSync } = require("child_process");
const hre = require("hardhat");

const targetAddress = "0x7292aAA37327b2290525aBaD5fe6cd9E20e19661";
const configFilePath = "./hardhat.config.js";
const originalConfig = fs.readFileSync(configFilePath, "utf-8");

const versions = ["0.8.17", "0.8.18", "0.8.19", "0.8.20", "0.8.21"];

function safelyUpdateSolidityVersion(version) {
  const updated = originalConfig.replace(
    /version:\s*"0\.8\.\d+"/,
    `version: "${version}"`
  );
  fs.writeFileSync(configFilePath, updated);
}

async function run() {
  for (const version of versions) {
    console.log(`\n=== Testing Solidity ${version} ===`);
    safelyUpdateSolidityVersion(version);

    try {
      execSync("npx hardhat clean", { stdio: "inherit" });
      execSync("npx hardhat compile --force", { stdio: "inherit" });

      const deployedBytecode = await hre.ethers.provider.getCode(targetAddress);
      const WrappedYUPFUN = await hre.ethers.getContractFactory("WrappedYUPFUN");
      const compiledBytecode = WrappedYUPFUN.bytecode;

      console.log("Deployed Bytecode Length:", deployedBytecode.length);
      console.log("Compiled Bytecode Length:", compiledBytecode.length);

      if (deployedBytecode === compiledBytecode) {
        console.log(`🎯 MATCH found with Solidity ${version}`);
        return;
      } else {
        console.log("❌ Mismatch");
      }
    } catch (err) {
      console.error(`🚨 Error testing ${version}: ${err.message}`);
    }
  }

  fs.writeFileSync(configFilePath, originalConfig); // restore original
  console.log("❌ No match found after testing all versions.");
}

run();
