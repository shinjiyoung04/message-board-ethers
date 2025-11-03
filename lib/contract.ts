import { ethers } from "ethers";
import abi from "./MessageBoard.json";
import { contractAddress } from "./constants";

export async function getContract() {
  if (typeof window === "undefined") throw new Error("브라우저 환경 필요");
  const { ethereum } = window as any;
  if (!ethereum) throw new Error("MetaMask가 설치되어 있지 않습니다.");
  const provider = new ethers.BrowserProvider(ethereum);
  const signer = await provider.getSigner();
  return new ethers.Contract(contractAddress, abi, signer);
}

export async function postMessage(text: string) {
  const contract = await getContract();
  const tx = await contract.postMessage(text);
  await tx.wait();
}

export async function getAllMessages() {
  const contract = await getContract();
  return await contract.getAllMessages();
}
