require('@nomicfoundation/hardhat-toolbox');
require('@openzeppelin/hardhat-upgrades'); // Add this line
require('dotenv').config();

if (!process.env.ETHEREUM_PRIVATE_KEY) {
  throw new Error("Please set ETHEREUM_PRIVATE_KEY in .env");
}

module.exports = {
  solidity: "0.8.22",
   paths: {
    sources: "./evm", // Points to your custom location
    artifacts: "./evm", // Custom artifacts output
  },
  networks: {
    ethereum: {
      url: process.env.ETHEREUM_RPC_URL,
      accounts: [process.env.ETHEREUM_PRIVATE_KEY],
      chainId: 1,
    },
    bsc: {
      url: process.env.BSC_RPC_URL,
      accounts: [process.env.BSC_PRIVATE_KEY],
      chainId: 56,
    },
    polygon: {
      url: process.env.POLYGON_RPC_URL,
      accounts: [process.env.POLYGON_PRIVATE_KEY],
      chainId: 137,
    },
    arbitrum: {
      url: process.env.ARBITRUM_RPC_URL,
      accounts: [process.env.ARBITRUM_PRIVATE_KEY],
      chainId: 42161,
    },
    base: {
      url: process.env.BASE_RPC_URL,
      accounts: [process.env.BASE_PRIVATE_KEY],
      chainId: 8453,
    },
  },
  /*
  etherscan: {
    apiKey: {
      ethereum: process.env.ETHERSCAN_API_KEY,
      bsc: process.env.BSCSCAN_API_KEY,
      polygon: process.env.POLYGONSCAN_API_KEY,
      arbitrum: process.env.ARBISCAN_API_KEY,
      base: process.env.BASESCAN_API_KEY,
    },
    customChains: [
      {
        network: "base",
        chainId: 8453,
        urls: {
          apiURL: "https://api.basescan.org/api",
          browserURL: "https://basescan.org"
        }
      }
    ]
  },*/
};