const hre = require("hardhat");

async function main() {
  const deployedBytecode = await hre.ethers.provider.getCode("0x7292aAA37327b2290525aBaD5fe6cd9E20e19661");
  console.log("Deployed Bytecode Length:", deployedBytecode.length);
  
  // Compare with local compilation
  const WrappedYUPFUN = await hre.ethers.getContractFactory("WrappedYUPFUN");
  const compiledBytecode = WrappedYUPFUN.bytecode;
  console.log("Compiled Bytecode Length:", compiledBytecode.length);
  
  console.log("Match Status:", deployedBytecode === compiledBytecode ? "✅ Match" : "❌ Mismatch");
}

main().catch(console.error);