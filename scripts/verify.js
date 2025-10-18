const hre = require("hardhat");

async function main() {
  await hre.run("verify:verify", {
    address: "0x7292aAA37327b2290525aBaD5fe6cd9E20e19661", // Your implementation contract
    constructorArguments: [], // UUPS uses initializer(), not constructor
    contract: "evm/WrappedYUPFUN.sol:WrappedYUPFUN" // Adjust path if needed
  });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
