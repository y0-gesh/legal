---
title: Privacy Policy for Outlexa
app_name: Outlexa – Expense & Budget Tracker
app_slug: outlexa
package_name: com.outlexa.app
doc_type: Privacy Policy
effective_date: November 26, 2026
description: Privacy Policy for Outlexa – Expense & Budget Tracker. Offline-first, encrypted on-device financial tracking.
---

**Effective Date:** November 26, 2026  
**App Name:** Outlexa – Expense & Budget Tracker  
**Developer / Publisher:** {{ site.developer_name }}  
**Package Name:** `com.outlexa.app`  
**Contact Email:** [{{ site.contact_email }}](mailto:{{ site.contact_email }})

---

## 1. Overview
Outlexa, developed and published by **{{ site.developer_name }}**, is designed with an **offline-first, privacy-by-default** philosophy. We believe your personal financial data belongs solely to you. Outlexa does not sell, rent, monetize, or transmit your financial transactions to third-party data brokers or marketing services.

---

## 2. Information We Collect and How We Use It

### A. Financial Transactions & Expense Data
- **What is collected:** Amounts, expense descriptions, dates, categories, budget limits, and financial obligations.
- **Where it is stored:** 100% locally on your device via encrypted local SQLite / AsyncStorage.
- **Cloud transfer:** Outlexa does not upload your transactional data to any remote cloud server. Automatic cloud backup is coming soon; currently only manual local JSON export/import is available.

### B. SMS Data (Bank Transaction Notifications)
- **Permissions Used:** `android.permission.READ_SMS`, `android.permission.RECEIVE_SMS`
- **Purpose:** To automatically detect, parse, and record debited bank/UPI expense alerts from financial institutions (e.g., SBI, HDFC, ICICI, Axis, Kotak, IOB, Paytm, GPay, PhonePe).
- **Processing Details:**
  - All SMS parsing is performed **100% locally on your device** using local regular expression pattern-matching.
  - Personal text messages, OTPs, promotional SMS, and non-financial messages are immediately discarded and never stored or logged.
  - SMS contents are **never transmitted off the device** to any external server.

### C. Voice & Audio Data (Whisper AI)
- **Permissions Used:** `android.permission.RECORD_AUDIO`
- **Purpose:** To allow hands-free voice logging of expenses (e.g. "Spent 250 on groceries yesterday").
- **Processing Details:**
  - Voice audio is transcribed using an embedded, local `whisper.cpp` AI model directly on your device CPU/NPU.
  - Audio recordings are processed in real-time in memory and deleted immediately after transcription. No audio files are ever saved or uploaded to the cloud.

### D. Images & Receipts
- **Access Method:** System Android Photo Picker & Android Share Intent (no broad `READ_MEDIA_IMAGES` storage permission required).
- **Purpose:** To allow users to select or share UPI receipt screenshots or payment bills to extract transaction details via on-device Optical Character Recognition (OCR).
- **Processing Details:**
  - OCR processing is performed locally on-device. No images are sent to external servers.

---

## 3. Data Sharing & Third Parties
- **No Third-Party Analytics:** Outlexa does not integrate third-party ad networks or tracking SDKs.
- **No Data Selling:** We do not sell, rent, or trade your personal or financial data under any circumstances.

---

## 4. Permissions Summary

| Permission | Purpose | Where Data Is Handled |
| :--- | :--- | :--- |
| `READ_SMS` / `RECEIVE_SMS` | Detect debit alerts from bank/UPI SMS | Strictly on-device; never uploaded |
| `RECORD_AUDIO` | Offline speech-to-text expense entry | Transcribed in real-time locally; discarded immediately |

---

## 5. Data Retention & Deletion
Because your data is stored locally on your device, you have complete control over it:
- You can export your data at any time via **Settings > Export App Data (Backup)**.
- You can delete all transactions and reset the database at any time via **Settings > Delete All Data**.
- Uninstalling the application removes all local data permanently.

---

## 6. Children's Privacy
Outlexa is not directed at children under the age of 13, and we do not knowingly collect personal information from children.

---

## 7. Changes to This Privacy Policy
We may update our Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.

---

## 8. Contact Us
If you have any questions or feedback regarding this Privacy Policy or Outlexa's data handling practices, please contact us at:  
**Email:** [{{ site.contact_email }}](mailto:{{ site.contact_email }})
