# 📱 WhatsApp Bot Setup Guide

## Current Status: DEMO MODE ✅

The WhatsApp bot is currently running in **demo mode** and will log messages to the console instead of sending real WhatsApp messages.

## 🚀 How to Test WhatsApp Bot (Demo Mode)

1. **Go to Collection Page** (`/collect`)
2. **Fill out the form** with herb details
3. **Add a phone number** (any valid format like `+1234567890`)
4. **Submit the form**
5. **Check browser console** - you'll see the WhatsApp message that would be sent

## 📋 Demo Mode Output Example

When you submit a collection, you'll see in the console:
```
📱 WhatsApp Demo Mode - Message would be sent:
To: 911234567890
Message: 🌿 *AyurTrace - Collection Registered*

Hello John Doe! 

Your herb collection has been successfully registered on the blockchain:

*Batch ID:* ASH-2024-001
*Herb:* Ashwagandha
*Status:* Collection Complete ✅

Your collection is now being processed. You'll receive updates as it progresses through the supply chain.

*Blockchain Transaction:* 0x1234...abcd

Thank you for using AyurTrace for authentic herb traceability!

---
AyurTrace - Blockchain Botanical Traceability
Powered by Web3 Technology
Type: text
```

## 🔧 To Enable Real WhatsApp Messages

### Step 1: Get WhatsApp Business API Access

1. **Create Facebook Developer Account**
   - Go to [developers.facebook.com](https://developers.facebook.com)
   - Create a new app
   - Add WhatsApp Business API product

2. **Get Required Credentials**
   - **Access Token**: From your WhatsApp Business API
   - **Phone Number ID**: Your WhatsApp Business phone number ID
   - **Webhook URL**: Your server endpoint for receiving messages

### Step 2: Configure Environment Variables

Create `.env.local` file in your project root:

```env
# WhatsApp Business API Configuration
NEXT_PUBLIC_WHATSAPP_API_URL=https://graph.facebook.com/v18.0
WHATSAPP_API_KEY=your_whatsapp_access_token_here
WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id_here

# Remove this line to enable real WhatsApp sending
# NEXT_PUBLIC_WHATSAPP_DEMO_MODE=true
```

### Step 3: Test Real WhatsApp Integration

1. **Remove demo mode** by deleting `NEXT_PUBLIC_WHATSAPP_DEMO_MODE=true`
2. **Add real credentials** to `.env.local`
3. **Restart the development server**
4. **Test collection form** - real WhatsApp messages will be sent

## 📱 Message Types Available

The WhatsApp bot can send these types of notifications:

1. **Collection Registered** - When herb is collected
2. **Processing Complete** - When processing is done
3. **Lab Results** - When lab tests are complete
4. **QR Generated** - When QR code is ready

## 🎯 Features Working in Demo Mode

- ✅ **Message Formatting** - Beautiful formatted messages
- ✅ **Phone Validation** - Validates phone number format
- ✅ **Error Handling** - Proper error handling
- ✅ **Multiple Templates** - Different message types
- ✅ **Console Logging** - See what would be sent

## 🚨 Important Notes

- **Demo Mode**: Messages are logged to console, not sent
- **Phone Format**: Automatically formats to international format
- **Rate Limiting**: Real API has rate limits
- **Cost**: WhatsApp Business API charges per message
- **Verification**: Phone numbers need to be verified for receiving messages

## 🔍 Troubleshooting

### If messages aren't appearing in console:
1. Check browser developer tools console
2. Ensure form submission is working
3. Verify phone number validation

### If real WhatsApp isn't working:
1. Check API credentials
2. Verify phone number format
3. Check API rate limits
4. Ensure webhook is configured

## 📞 Support

For WhatsApp Business API setup help:
- [WhatsApp Business API Documentation](https://developers.facebook.com/docs/whatsapp)
- [Facebook Developer Support](https://developers.facebook.com/support)
