const { ethers } = require("hardhat");
const { getImplementationAddress } = require("@openzeppelin/upgrades-core");

async function main() {
  const proxyAddress = "0x5a76bD9EeBAbcA90f584DF1a4B85baC95483EF14";
  const implAddress = await getImplementationAddress(ethers.provider, proxyAddress);
  console.log("Implementation address:", implAddress);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
