---
layout: policy
title: Privacy Policy for Outlexa
app_name: Outlexa – Expense & Budget Tracker
app_slug: outlexa
package_name: com.outlexa.app
doc_type: Privacy Policy
effective_date: November 26, 2026
description: Privacy Policy for Outlexa – Expense & Budget Tracker. Offline-first, encrypted on-device financial tracking.
---

## 1. Overview & Core Philosophy
**Outlexa** is designed from the ground up with an **offline-first, privacy-by-default** philosophy. We firmly believe that your personal financial transactions, income, and spending habits belong solely to you. 

<div class="highlight-box">
  <strong>Offline-First Guarantee:</strong> Outlexa does not sell, rent, monetize, or transmit your financial data to third-party data brokers, ad networks, or external servers. Everything is processed directly on your device.
</div>

---

## 2. Information We Collect and How We Use It

### A. Financial Transactions & Expense Records
- **What is collected:** Amounts, expense descriptions, dates, spending categories, budget limits, and financial obligations.
- **Where it is stored:** 100% locally on your device via encrypted local SQLite / AsyncStorage databases.
- **Cloud transfer:** Outlexa does **not** upload your transactional data to any remote cloud server. All reports, analytics, and category calculations are computed directly on your device CPU.

### B. SMS Data (Bank & Payment Transaction Notifications)
- **Permissions Requested:** `android.permission.READ_SMS`, `android.permission.RECEIVE_SMS`
- **Purpose:** To automatically detect, parse, and record debited bank and UPI expense alerts from financial institutions (e.g., SBI, HDFC, ICICI, Axis, Kotak, IOB, Paytm, GPay, PhonePe).
- **Processing Details:** 
  - All SMS parsing is performed **100% locally on your device** using local regular expression pattern-matching.
  - Personal text messages, OTPs, promotional SMS, and non-financial messages are immediately discarded and never stored or logged.
  - SMS contents are **strictly never transmitted off the device** to any external server or API.

### C. Voice & Audio Data (Whisper AI Offline Voice Logging)
- **Permissions Requested:** `android.permission.RECORD_AUDIO`
- **Purpose:** To allow hands-free voice logging of expenses (e.g. *"Spent 250 on groceries yesterday"*).
- **Processing Details:**
  - Voice audio is transcribed using an embedded, local `whisper.cpp` AI model directly on your device CPU/NPU.
  - Audio recordings are processed in real-time in memory and discarded immediately after transcription. No audio files are ever saved, cached to persistent storage, or uploaded to the cloud.

### D. Images & Receipts (OCR Receipt Scanner)
- **Permissions Requested:** `android.permission.READ_MEDIA_IMAGES`
- **Purpose:** To allow users to select UPI receipt screenshots or payment bills to extract transaction details via on-device Optical Character Recognition (OCR).
- **Processing Details:**
  - OCR processing is performed locally on-device. No images, scans, or extracted receipt metadata are sent to external servers.

---

## 3. Permissions Summary

| Permission | Purpose | Where Data Is Handled |
| :--- | :--- | :--- |
| `READ_SMS` / `RECEIVE_SMS` | Detect debit alerts from bank/UPI SMS | Strictly on-device; never uploaded |
| `RECORD_AUDIO` | Offline speech-to-text expense entry | Transcribed in real-time locally; discarded immediately |
| `READ_MEDIA_IMAGES` | OCR parsing of payment receipts | Processed locally on-device |

---

## 4. Third-Party Services & Analytics
- **No Third-Party Analytics SDKs:** Outlexa does not integrate advertising SDKs, tracking libraries, or user-profiling telemetry tools (no Google AdMob, no Facebook Audience Network, no third-party tracking pixels).
- **No Data Selling:** We do not sell, rent, license, or trade your personal or financial data under any circumstances.

---

## 5. Security Practices
{% include security_boilerplate.html %}

---

## 6. Data Retention, Export & Deletion
{% include data_deletion_boilerplate.html %}

---

## 7. Children's Privacy
Outlexa is not directed at children under the age of 13, and we do not knowingly collect personal information from children.

---

## 8. Changes to This Privacy Policy
We may update our Privacy Policy from time to time to reflect product enhancements or regulatory requirements. Any updates will be published immediately on this page with an updated effective date.

---

## 9. Contact
For questions, concerns, or support regarding this privacy policy, contact:

[{{ site.contact_email }}](mailto:{{ site.contact_email }})
