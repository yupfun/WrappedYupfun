const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("WrappedYUPFUN", function () {
  let token, deployer, bridge, user;

  beforeEach(async () => {
    [deployer, bridge, user] = await ethers.getSigners();
    const WrappedYUPFUN = await ethers.getContractFactory("WrappedYUPFUN");
    token = await WrappedYUPFUN.deploy(bridge.address);
    await token.waitForDeployment();
  });

  it("should set the correct name and symbol", async () => {
    expect(await token.name()).to.equal("YUPFUN Token");
    expect(await token.symbol()).to.equal("YUPFUN");
    expect(await token.decimals()).to.equal(6);
  });

  it("should allow bridge to mint tokens", async () => {
    const amount = ethers.parseUnits("1000", 6);
    await token.connect(bridge).mint(user.address, amount);
    expect(await token.balanceOf(user.address)).to.equal(amount);
  });

  it("should allow a user to burn their tokens", async () => {
    const amount = ethers.parseUnits("500", 6);
    await token.connect(bridge).mint(user.address, amount);
    await token.connect(user).burn(amount);
    expect(await token.balanceOf(user.address)).to.equal(0);
  });

  it("should reject mint from unauthorized account", async () => {
    const amount = ethers.parseUnits("1000", 6);
    await expect(token.connect(user).mint(user.address, amount)).to.be.reverted;
  });

  it("should simulate a cross-chain bridge lock/mint + burn/release flow", async () => {
    const lockAmount = ethers.parseUnits("1000", 6);
    await token.connect(bridge).mint(user.address, lockAmount); // mint on destination chain
    await token.connect(user).burn(lockAmount); // simulate bridge burn to unlock original token
    expect(await token.balanceOf(user.address)).to.equal(0);
  });
});