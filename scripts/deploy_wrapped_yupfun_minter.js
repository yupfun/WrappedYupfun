const { ethers, upgrades } = require("hardhat");

async function main() {
  const wormholeAddress = "0x..."; // 🟡 Replace with actual Wormhole core address
  const wrappedYUPFUNAddress = "0x..."; // 🟡 Replace with deployed Wrapped YUPFUN token

  const Minter = await ethers.getContractFactory("WrappedYUPFUNMinter");
  const minter = await upgrades.deployProxy(Minter, [wormholeAddress, wrappedYUPFUNAddress], {
    initializer: "initialize",
  });

  await minter.waitForDeployment();

  console.log("✅ WrappedYUPFUNMinter deployed at:", await minter.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
