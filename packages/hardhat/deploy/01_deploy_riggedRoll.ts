import { artifacts, deployScript } from "../rocketh/deploy.js";

export default deployScript(
  async env => {
    const diceGame = env.get("DiceGame");
    const diceGameAddress = diceGame.address;

    const riggedRoll = await env.deploy("RiggedRoll", {
      account: env.namedAccounts.deployer,
      artifact: artifacts.RiggedRoll,
      args: [diceGameAddress],
    });

    const owner = process.env.DICE_OWNER;
    if (owner && (!/^0x[0-9a-fA-F]{40}$/.test(owner) || /^0x0{40}$/.test(owner))) {
      throw new Error("Invalid DICE_OWNER address");
    }
    if (owner && owner.toLowerCase() !== env.namedAccounts.deployer.toLowerCase()) {
      await env.execute(riggedRoll, {
        functionName: "transferOwnership",
        args: [owner as `0x${string}`],
        account: env.namedAccounts.deployer,
      });
    }
  },
  { tags: ["RiggedRoll"] },
);

