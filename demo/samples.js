// Northstar | Developed by Sultan Aljobran
// SPDX-FileCopyrightText: 2026 Sultan Aljobran
// All rights reserved.
/* This is a set of scripted scenes. There is no invoice reader or matching engine here. */
'use strict';
const examples = (() => {
  const switches = {supplier:'Sample Switches', product:'FUSES', line:'1', po:'SAMPLE-PO-101',
    qty:'2', available:'4.0', rate:'3.00', price:'3.00', net:'6.00', vat:'0.90', gross:'6.90',
    gap:'0.00', status:'Matched', format:'Deterministic JSON', date:'12 Dec 2026'};
  const first = {...switches, file:'invoice-1.json', ref:'PUBLIC-DEMO-001'};
  const second = {...switches, file:'invoice-2.xml', ref:'PUBLIC-DEMO-002', po:'SAMPLE-PO-102',
    product:'RELAYS', available:'2.0', line:'2', format:'Deterministic XML'};
  const quantity = {...switches, file:'invoice-3.json', ref:'PUBLIC-DEMO-003',
    status:'Quantity discrepancy', qty:'5', net:'15.00', vat:'2.25', gross:'17.25',
    issue:{field:'quantity', actual:'5', expected:'4.0', change:'+1.0',
      reason:'The invoice calls for five units. Only four remain available on the purchase order.',
      next:'Ask procurement to check the extra unit. Keep the printed quantity unchanged.'}};
  const price = {...switches, file:'invoice-4.json', ref:'PUBLIC-DEMO-004',
    status:'Price discrepancy', price:'4.00', net:'8.00', vat:'1.20', gross:'9.20', gap:'+2.30',
    issue:{field:'unit price', actual:'SAR 4.00', expected:'SAR 3.00', change:'+1.00',
      reason:'The supplier charged SAR 1.00 more per unit. For two units the difference is SAR 2.30 including VAT.',
      next:'Ask the buyer to confirm the agreed price or request a corrected invoice.'}};
  const scan = {...switches, ref:'PUBLIC-DEMO-005', file:'invoice-5.pdf',
    qty:'1', net:'3.00', vat:'0.45', gross:'3.45', format:'Digital PDF', pdf:true};
  return [
    {key:'match', name:'Supplier invoices', title:'Successful match', files:[first,second], sums:[0,6.90,13.80],
      info:'Compare two invoices with their purchase orders. Inspect both matches before reviewing the sources.'},
    {key:'quantity',name:'Quantity review',title:'Quantity exception',files:[quantity],sums:[0,17.25],
      info:'Check what happens when the supplier invoices five units but only four are available.'},
    {key:'price',name:'Price review',title:'Price discrepancy',files:[price],sums:[0,9.20],
      info:'Find a unit price above the purchase order and inspect its effect on the invoice total.'},
    {key:'duplicate',name:'Duplicate check',title:'Repeated submission',files:[first,second],sums:[0,0,0],repeat:true,
      info:'Resubmit the two supplier invoices. Both are already present in the sample history.'},
    {key:'pdf',name:'Document review',title:'Digital PDF review',files:[scan],sums:[0,3.45],
      info:'Inspect a simulated extraction. Compare each proposed field with the sample digital invoice.'}
  ];
})();
