# One extra unit

[Back to Northstar](README.md) · [Inspect the quantity exception](media/04-quantity-exception.png)

## The decision

An accounts payable reviewer receives a supplier invoice for five fuses. The agreed unit price is SAR 3.00. The invoice shows SAR 15.00 net, SAR 2.25 VAT and SAR 17.25 total. Its arithmetic checks out. The open purchase order has four units available.

**Should this invoice move forward?** The reviewer needs the buyer to explain the fifth unit before the discrepancy can be resolved.

## Follow the evidence

1. Open **Quantity review** in the demo's batch history. Select the invoice to see the primary finding.
2. Compare five invoiced units with four available. The difference is **+1 unit**. The unit price agrees with the order, which explains why the quantity warning matters even when the price is correct.
3. Check the source without changing the printed quantity. Reviewing the fields leaves the exception open.
4. Ask procurement whether the extra unit was authorized. If the order is wrong, the buyer must resolve it through the normal purchasing process. If the supplier is wrong, request a corrected invoice.

## Compare three outcomes

| Sample | Observed difference | Review decision |
| --- | --- | --- |
| Two matching references | SAR 6.90 each, SAR 13.80 combined | Confirm each source before any further decision. |
| Unit price mismatch | Two units at SAR 4.00 instead of SAR 3.00 | Investigate SAR 2.00 net and SAR 0.30 VAT in additional cost. |
| Same two files again | SAR 0.00 additional value | Inspect the prior batch and avoid counting it twice. |

The PDF scenario adds a separate check. Compare all ten proposed fields with the recreated document. A review mark records progress in the example only.

## What a pilot would measure

Track active review minutes per unique invoice, time waiting for procurement, unresolved exceptions and duplicate value excluded. Compare like-for-like batches with similar document types and complexity. These are proposed measures. No employee productivity gain or financial saving has been established.

All examples are fictional. The simulation ends before release, posting or payment.
