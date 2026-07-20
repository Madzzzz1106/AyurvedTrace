import { ethers } from 'ethers'

export interface BatchData {
  id: string
  herbName: string
  scientificName: string
  quantity: number
  grade: string
  location: {
    lat: number
    lng: number
    address: string
  }
  collector: {
    id: string
    name: string
    phone: string
  }
  collectionDate: string
  qualityMetrics: {
    moisture: number
    ashContent: number
    activeCompounds: number
  }
  labResults: {
    heavyMetals: boolean
    pesticides: boolean
    microbial: boolean
    dnaAuth: boolean
  }
}

export interface BlockchainTransaction {
  hash: string
  blockNumber: number
  timestamp: number
  gasUsed: string
  status: 'pending' | 'confirmed' | 'failed'
}

export class BlockchainService {
  private provider: ethers.Provider
  private wallet: ethers.Wallet | null = null
  private contract: ethers.Contract | null = null

  constructor() {
    this.provider = new ethers.JsonRpcProvider(process.env.NEXT_PUBLIC_RPC_URL || 'http://localhost:8545')
  }

  async connectWallet(): Promise<string> {
    if (typeof window === 'undefined' || !window.ethereum) {
      throw new Error('MetaMask not found')
    }

    const provider = new ethers.BrowserProvider(window.ethereum)
    const signer = await provider.getSigner()
    this.wallet = signer as ethers.Wallet
    this.contract = new ethers.Contract(
      process.env.NEXT_PUBLIC_CONTRACT_ADDRESS!,
      this.getContractABI(),
      signer
    )

    return await signer.getAddress()
  }

  async createBatch(batchData: BatchData): Promise<BlockchainTransaction> {
    if (!this.contract) {
      throw new Error('Wallet not connected')
    }

    const tx = await this.contract.createBatch(
      batchData.id,
      batchData.herbName,
      batchData.scientificName,
      ethers.parseUnits(batchData.quantity.toString(), 18),
      batchData.grade,
      [batchData.location.lat, batchData.location.lng],
      batchData.location.address,
      batchData.collector.id,
      batchData.collector.name,
      batchData.collector.phone,
      Math.floor(new Date(batchData.collectionDate).getTime() / 1000),
      batchData.qualityMetrics,
      batchData.labResults
    )

    const receipt = await tx.wait()
    
    return {
      hash: tx.hash,
      blockNumber: receipt.blockNumber,
      timestamp: Date.now(),
      gasUsed: receipt.gasUsed.toString(),
      status: 'confirmed'
    }
  }

  async getBatch(transactionHash: string): Promise<BatchData | null> {
    if (!this.contract) {
      throw new Error('Wallet not connected')
    }

    try {
      const batch = await this.contract.getBatch(transactionHash)
      return this.parseBatchData(batch)
    } catch (error) {
      console.error('Error fetching batch:', error)
      return null
    }
  }

  async verifyBatch(transactionHash: string): Promise<boolean> {
    if (!this.contract) {
      throw new Error('Wallet not connected')
    }

    try {
      return await this.contract.verifyBatch(transactionHash)
    } catch (error) {
      console.error('Error verifying batch:', error)
      return false
    }
  }

  async getBatchHistory(transactionHash: string): Promise<BlockchainTransaction[]> {
    if (!this.contract) {
      throw new Error('Wallet not connected')
    }

    try {
      const events = await this.contract.queryFilter(
        this.contract.filters.BatchUpdated(transactionHash)
      )
      
      return events.map(event => ({
        hash: event.transactionHash,
        blockNumber: event.blockNumber,
        timestamp: Date.now(),
        gasUsed: '0',
        status: 'confirmed' as const
      }))
    } catch (error) {
      console.error('Error fetching batch history:', error)
      return []
    }
  }

  private getContractABI(): any[] {
    return [
      "function createBatch(string memory batchId, string memory herbName, string memory scientificName, uint256 quantity, string memory grade, uint256[2] memory location, string memory address, string memory collectorId, string memory collectorName, string memory collectorPhone, uint256 collectionDate, tuple(uint256 moisture, uint256 ashContent, uint256 activeCompounds) memory qualityMetrics, tuple(bool heavyMetals, bool pesticides, bool microbial, bool dnaAuth) memory labResults) external",
      "function getBatch(string memory transactionHash) external view returns (tuple(string batchId, string herbName, string scientificName, uint256 quantity, string grade, uint256[2] location, string address, string collectorId, string collectorName, string collectorPhone, uint256 collectionDate, tuple(uint256 moisture, uint256 ashContent, uint256 activeCompounds) qualityMetrics, tuple(bool heavyMetals, bool pesticides, bool microbial, bool dnaAuth) labResults))",
      "function verifyBatch(string memory transactionHash) external view returns (bool)",
      "event BatchUpdated(string indexed transactionHash, string batchId, uint256 timestamp)"
    ]
  }

  private parseBatchData(batch: any): BatchData {
    return {
      id: batch.batchId,
      herbName: batch.herbName,
      scientificName: batch.scientificName,
      quantity: parseFloat(ethers.formatEther(batch.quantity)),
      grade: batch.grade,
      location: {
        lat: Number(batch.location[0]) / 1000000,
        lng: Number(batch.location[1]) / 1000000,
        address: batch.address
      },
      collector: {
        id: batch.collectorId,
        name: batch.collectorName,
        phone: batch.collectorPhone
      },
      collectionDate: new Date(Number(batch.collectionDate) * 1000).toISOString(),
      qualityMetrics: {
        moisture: Number(batch.qualityMetrics.moisture),
        ashContent: Number(batch.qualityMetrics.ashContent),
        activeCompounds: Number(batch.qualityMetrics.activeCompounds)
      },
      labResults: {
        heavyMetals: batch.labResults.heavyMetals,
        pesticides: batch.labResults.pesticides,
        microbial: batch.labResults.microbial,
        dnaAuth: batch.labResults.dnaAuth
      }
    }
  }
}

export const blockchainService = new BlockchainService()
