import axios from 'axios'

export interface WhatsAppMessage {
  to: string
  message: string
  type: 'text' | 'template' | 'media'
  mediaUrl?: string
}

export interface NotificationTemplate {
  type: 'collection_registered' | 'processing_complete' | 'lab_results' | 'qr_generated'
  batchId: string
  herbName: string
  collectorName: string
  phoneNumber: string
  additionalData?: any
}

export class WhatsAppBotService {
  private apiUrl: string
  private apiKey: string
  private phoneNumberId: string

  constructor() {
    this.apiUrl = process.env.NEXT_PUBLIC_WHATSAPP_API_URL || 'https://graph.facebook.com/v18.0'
    this.apiKey = process.env.WHATSAPP_API_KEY || ''
    this.phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID || ''
  }

  async sendMessage(message: WhatsAppMessage): Promise<{ success: boolean; messageId?: string; error?: string }> {
    try {
      // Demo mode - simulate sending without real API
      if (process.env.NEXT_PUBLIC_WHATSAPP_DEMO_MODE === 'true' || !this.apiKey) {
        console.log('📱 WhatsApp Demo Mode - Message would be sent:')
        console.log('To:', message.to)
        console.log('Message:', message.message)
        console.log('Type:', message.type)
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        return {
          success: true,
          messageId: `demo_${Date.now()}`
        }
      }

      const response = await axios.post(
        `${this.apiUrl}/${this.phoneNumberId}/messages`,
        {
          messaging_product: 'whatsapp',
          to: message.to,
          type: message.type,
          [message.type]: {
            text: { body: message.message },
            ...(message.mediaUrl && { media: { link: message.mediaUrl } })
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      )

      return {
        success: true,
        messageId: response.data.messages[0].id
      }
    } catch (error: any) {
      console.error('WhatsApp API error:', error.response?.data || error.message)
      return {
        success: false,
        error: error.response?.data?.error?.message || 'Failed to send message'
      }
    }
  }

  async sendCollectionRegisteredNotification(template: NotificationTemplate): Promise<{ success: boolean; messageId?: string }> {
    const message = this.formatCollectionRegisteredMessage(template)
    
    return this.sendMessage({
      to: template.phoneNumber,
      message,
      type: 'text'
    })
  }

  async sendProcessingCompleteNotification(template: NotificationTemplate): Promise<{ success: boolean; messageId?: string }> {
    const message = this.formatProcessingCompleteMessage(template)
    
    return this.sendMessage({
      to: template.phoneNumber,
      message,
      type: 'text'
    })
  }

  async sendLabResultsNotification(template: NotificationTemplate): Promise<{ success: boolean; messageId?: string }> {
    const message = this.formatLabResultsMessage(template)
    
    return this.sendMessage({
      to: template.phoneNumber,
      message,
      type: 'text'
    })
  }

  async sendQRGeneratedNotification(template: NotificationTemplate): Promise<{ success: boolean; messageId?: string }> {
    const message = this.formatQRGeneratedMessage(template)
    
    return this.sendMessage({
      to: template.phoneNumber,
      message,
      type: 'text'
    })
  }

  private formatCollectionRegisteredMessage(template: NotificationTemplate): string {
    return `🌿 *AyurTrace - Collection Registered*

Hello ${template.collectorName}! 

Your herb collection has been successfully registered on the blockchain:

*Batch ID:* ${template.batchId}
*Herb:* ${template.herbName}
*Status:* Collection Complete ✅

Your collection is now being processed. You'll receive updates as it progresses through the supply chain.

*Blockchain Transaction:* ${template.additionalData?.transactionHash || 'Pending'}

Thank you for using AyurTrace for authentic herb traceability!

---
AyurTrace - Blockchain Botanical Traceability
Powered by Web3 Technology`
  }

  private formatProcessingCompleteMessage(template: NotificationTemplate): string {
    return `⚙️ *AyurTrace - Processing Complete*

Hello ${template.collectorName}!

Your herb batch has completed processing:

*Batch ID:* ${template.batchId}
*Herb:* ${template.herbName}
*Status:* Processing Complete ✅

The batch is now ready for:
• Lab testing
• Quality verification
• QR code generation

You'll be notified when lab results are available.

---
AyurTrace - Blockchain Botanical Traceability
Powered by Web3 Technology`
  }

  private formatLabResultsMessage(template: NotificationTemplate): string {
    const results = template.additionalData?.labResults || {}
    const passed = results.heavyMetals && results.pesticides && results.microbial && results.dnaAuth

    return `🧪 *AyurTrace - Lab Results Available*

Hello ${template.collectorName}!

Lab test results for your herb batch are now available:

*Batch ID:* ${template.batchId}
*Herb:* ${template.herbName}
*Overall Status:* ${passed ? '✅ PASSED' : '❌ FAILED'}

*Test Results:*
• Heavy Metals: ${results.heavyMetals ? '✅ PASS' : '❌ FAIL'}
• Pesticides: ${results.pesticides ? '✅ PASS' : '❌ FAIL'}
• Microbial: ${results.microbial ? '✅ PASS' : '❌ FAIL'}
• DNA Auth: ${results.dnaAuth ? '✅ CONFIRMED' : '❌ FAILED'}

${passed ? 'Your batch is ready for QR code generation!' : 'Please contact support for further assistance.'}

---
AyurTrace - Blockchain Botanical Traceability
Powered by Web3 Technology`
  }

  private formatQRGeneratedMessage(template: NotificationTemplate): string {
    return `📱 *AyurTrace - QR Code Generated*

Hello ${template.collectorName}!

Your herb batch QR code has been generated:

*Batch ID:* ${template.batchId}
*Herb:* ${template.herbName}
*Status:* Ready for Consumer Access ✅

*QR Code Link:* ${template.additionalData?.qrCodeUrl || 'Available in dashboard'}

Consumers can now scan the QR code to view the complete provenance of your herbs, including:
• Collection details
• Processing journey
• Lab results
• Blockchain verification

Thank you for contributing to transparent herb traceability!

---
AyurTrace - Blockchain Botanical Traceability
Powered by Web3 Technology`
  }

  // Utility method to validate phone number format
  validatePhoneNumber(phoneNumber: string): boolean {
    // Remove all non-digit characters
    const cleaned = phoneNumber.replace(/\D/g, '')
    
    // Check if it's a valid international format (10-15 digits)
    return cleaned.length >= 10 && cleaned.length <= 15
  }

  // Format phone number for WhatsApp API
  formatPhoneNumber(phoneNumber: string): string {
    const cleaned = phoneNumber.replace(/\D/g, '')
    
    // Add country code if not present (assuming India +91)
    if (cleaned.length === 10) {
      return `91${cleaned}`
    }
    
    return cleaned
  }
}

export const whatsappBot = new WhatsAppBotService()

// React hook for WhatsApp notifications
export function useWhatsAppNotifications() {
  const sendCollectionNotification = async (data: {
    batchId: string
    herbName: string
    collectorName: string
    phoneNumber: string
    transactionHash?: string
  }) => {
    return whatsappBot.sendCollectionRegisteredNotification({
      type: 'collection_registered',
      batchId: data.batchId,
      herbName: data.herbName,
      collectorName: data.collectorName,
      phoneNumber: whatsappBot.formatPhoneNumber(data.phoneNumber),
      additionalData: { transactionHash: data.transactionHash }
    })
  }

  const sendProcessingNotification = async (data: {
    batchId: string
    herbName: string
    collectorName: string
    phoneNumber: string
  }) => {
    return whatsappBot.sendProcessingCompleteNotification({
      type: 'processing_complete',
      batchId: data.batchId,
      herbName: data.herbName,
      collectorName: data.collectorName,
      phoneNumber: whatsappBot.formatPhoneNumber(data.phoneNumber)
    })
  }

  const sendLabResultsNotification = async (data: {
    batchId: string
    herbName: string
    collectorName: string
    phoneNumber: string
    labResults: any
  }) => {
    return whatsappBot.sendLabResultsNotification({
      type: 'lab_results',
      batchId: data.batchId,
      herbName: data.herbName,
      collectorName: data.collectorName,
      phoneNumber: whatsappBot.formatPhoneNumber(data.phoneNumber),
      additionalData: { labResults: data.labResults }
    })
  }

  const sendQRNotification = async (data: {
    batchId: string
    herbName: string
    collectorName: string
    phoneNumber: string
    qrCodeUrl?: string
  }) => {
    return whatsappBot.sendQRGeneratedNotification({
      type: 'qr_generated',
      batchId: data.batchId,
      herbName: data.herbName,
      collectorName: data.collectorName,
      phoneNumber: whatsappBot.formatPhoneNumber(data.phoneNumber),
      additionalData: { qrCodeUrl: data.qrCodeUrl }
    })
  }

  return {
    sendCollectionNotification,
    sendProcessingNotification,
    sendLabResultsNotification,
    sendQRNotification,
    validatePhoneNumber: whatsappBot.validatePhoneNumber.bind(whatsappBot)
  }
}
