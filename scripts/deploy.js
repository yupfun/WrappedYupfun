const { ethers, upgrades } = require("hardhat");

async function main() {
    // Deploy price reader first
    const YupfunPriceReader = await ethers.getContractFactory("YupfunPriceReader");
    const reader = await YupfunPriceReader.deploy();
    await reader.waitForDeployment();
    const readerAddress = await reader.getAddress();
    console.log("YupfunPriceReader deployed to:", readerAddress);

    // Deploy upgradeable proxy for YUPFUNToken
    const YUPFUNToken = await ethers.getContractFactory("YUPFUNToken");

    const admin = "0x8C52Cd01347995F14Ca858e69A6e18c36c0450cb"; // replace with your wallet
    const token = await upgrades.deployProxy(YUPFUNToken, [admin, readerAddress], {
        initializer: "initialize",
        kind: "uups"
    });

    await token.waitForDeployment();
    console.log("YUPFUNToken proxy deployed to:", await token.getAddress());
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
