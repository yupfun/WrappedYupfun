const { ethers } = require("hardhat");
const fs = require("fs");

async function main() {
  const minterAddress = "0x..."; // 🟡 Replace with deployed Minter contract
  const minter = await ethers.getContractAt("WrappedYUPFUNMinter", minterAddress);

  const vaaBytes = fs.readFileSync("./vaa/sample_vaa.bin"); // 🟡 Replace with actual VAA file
  const tx = await minter.mintWithVAA(vaaBytes);
  await tx.wait();

  console.log("✅ VAA submitted and tokens minted");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
