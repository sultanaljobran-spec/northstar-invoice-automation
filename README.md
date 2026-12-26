<img src="media/northstar.svg" alt="" width="52">

# Northstar

**Intelligent Invoice Automation**

AI-assisted invoice processing, ERP integration, purchase order matching and exception management. A privately developed enterprise software portfolio by **Sultan Aljobran**.

[![Play the Northstar film. Five units invoiced and four available on the purchase order.](media/preview.jpg)](media/Northstar-Heart-HD.mp4)

**[Watch Demo](media/Northstar-Heart-HD.mp4)** · **[Try Interactive Demo](https://github.com/sultanaljobran-spec/northstar-invoice-automation/archive/refs/heads/main.zip)** · **[Download Offline Demo](https://github.com/sultanaljobran-spec/northstar-invoice-automation/raw/refs/heads/main/offline/Northstar.html?download=1)**

[Read the English transcript](media/transcript.md)

## Try the interactive demo

**Private preview.** Sign in with an authorized GitHub account. The demo runs locally while public hosting is on hold.

- **Try Interactive Demo** downloads the static showcase as a ZIP. Extract it and open [index.html](index.html) in a modern browser. Keep the adjacent folders in place.
- **Download Offline Demo** opens the standalone file. If your browser displays its source, save it as `Northstar.html` or use **Download raw file** on the [file page](offline/Northstar.html). Open the saved file in a browser. It contains the entire simulation.

Start with **New batch**, choose **Successful match**, select both samples and start processing. Open an invoice reference to compare it with the order. Use **Batch history** to jump between examples or **Replay** to watch a batch again.

| Scenario | What to look for |
| --- | --- |
| Successful match | Two preliminary matches totaling SAR 13.80 |
| Quantity exception | Five units invoiced against four available |
| Price discrepancy | SAR 4.00 per unit charged against SAR 3.00 agreed |
| Repeated submission | Two duplicate files add SAR 0.00 |
| Digital PDF review | Verify each proposed field against a recreated source |

**Interactive Demo · Synthetic Data** — These examples use scripted outcomes. AI, PDF extraction and ERP responses are simulated. The demo accepts no uploads and requires no sign-in. It connects to no AI or ERP service and performs no financial operations. Review marks clear when you change scenarios or reset. [Privacy and security](SECURITY.md)

## The business problem

An invoice can add up correctly and still exceed the remaining purchase order quantity. The reviewer has to identify the line, check prior commitments and explain the discrepancy to the buyer. A resubmitted invoice can also distort the value of a batch.

## How Northstar helps

Northstar collects the relevant evidence in one workspace. Accounts payable can triage a batch, compare the supplier's figures with the order and take exceptions to procurement. A preliminary match still needs a person to check the source. The ERP retains financial authority.

## Product capabilities

| Work area | Private application |
| --- | --- |
| Intake | Group digital invoices into batches, screen documents and identify repeats. |
| Extraction | Read structured invoices deterministically and propose fields from digital PDFs with local AI. |
| Matching | Check the supplier, purchase order, prices and available units. |
| Exceptions | Separate the primary discrepancy from related effects and retain the source for review. |
| Accountability | Track review and delivery status separately, with an audit trail and restricted ERP access. |

## Application screenshots

These are captures of the private application using synthetic records. Select an image to inspect the original.

| Invoice batch | Purchase order comparison |
| --- | --- |
| [![Two preliminary matches totaling SAR 13.80](media/01-invoice-batch.png)](media/01-invoice-batch.png) | [![An invoice beside the order line and workflow status](media/02-purchase-order.png)](media/02-purchase-order.png) |
| **Duplicate prevention** | **Quantity exception** |
| [![Repeated submissions excluded from invoice value](media/03-duplicate-check.png)](media/03-duplicate-check.png) | [![Five units invoiced against four available](media/04-quantity-exception.png)](media/04-quantity-exception.png) |

## System architecture

![Private system overview. Reviewers use the workspace to compare document evidence with restricted order data. Financial decisions stay in the ERP.](media/system.svg)

The private application connects document processing and human review with read-only ERP checks. Financial execution is disabled in the demonstration. The public simulation runs entirely in the browser and has no connection to that system.

## AI processing workflow

![Structured inputs and digital PDFs take separate paths to validation and source review. Uncertain values require human attention.](media/processing.svg)

The model proposes fields. Source checks and arithmetic can surface discrepancies. Uncertain values stay open for human review. The printed invoice remains the reference.

## Technology stack

| Component | Technology |
| --- | --- |
| Private workspace | React and TypeScript |
| Processing and persistence | Python, FastAPI and PostgreSQL |
| Local inference | Qwen3 1.7B via llama.cpp on CPU or CUDA |
| Enterprise integration | Odoo Community |
| Public demo | Standalone HTML, CSS, JavaScript and SVG |

## Business case study

**Would you catch one extra unit?** A buyer agreed on SAR 3.00 per unit. Five units at that rate give the correct subtotal, but the order has only four units left. [Follow the review from intake to the buyer's decision](case-study.md).

## Verified testing and limits

The private V1.0 synthetic qualification recorded 260 passing backend tests with one deprecation warning. Browser checks covered 90 screen cases, 20 fixture cases and 12 keyboard checks. A controlled restart preserved the five test documents and 50 audit events. Offline CPU and CUDA inference were exercised with two digital PDFs. Both invoices remained subject to human review.

Those results describe a controlled test environment. Scanned documents remain experimental and outside automated financial processing. There is no production certification, general accuracy guarantee, complete accessibility assessment or measured productivity saving.

## Source and demonstration access

The full application and its history remain private. This repository contains only the portfolio, reviewed media and independently written simulation. A supervised full-system demonstration would require separate approval. No live access is offered here.

[Security reporting](SECURITY.md) · [Attribution and third-party notices](THIRD_PARTY_NOTICES.md)

## About the developer

**Sultan Aljobran** developed Northstar to explore how information systems connect accounts payable, procurement and finance. The project brings together business process analysis, AI-assisted document review, ERP integration and operational controls.
