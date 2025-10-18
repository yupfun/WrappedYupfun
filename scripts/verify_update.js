
const { run } = require("hardhat");

async function main() {
    const readerAddress = "0xYourReaderAddress"; // Replace after deployment
    const implementationAddress = "0xYourImplementationAddress"; // From proxy after deployment
    const admin = "0xYourAdminWallet"; // Used in initialize()
    const priceReader = readerAddress;

    // Verify the reader contract
    await run("verify:verify", {
        address: readerAddress,
        constructorArguments: []
    });

    // Verify the logic contract (YUPFUNToken)
    await run("verify:verify", {
        address: implementationAddress,
        constructorArguments: [] // UUPS uses initializer instead
    });
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
