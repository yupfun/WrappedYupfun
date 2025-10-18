
const { ethers, upgrades } = require("hardhat");

async function main() {
    const proxyAddress = "0xYourProxyAddress"; // Replace with your proxy address

    const YUPFUNTokenV2 = await ethers.getContractFactory("YUPFUNToken");
    const upgraded = await upgrades.upgradeProxy(proxyAddress, YUPFUNTokenV2);
    console.log("Upgraded YUPFUNToken at proxy address:", await upgraded.getAddress());
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
