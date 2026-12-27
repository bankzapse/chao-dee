/**
 * ผูกผู้เช่ากลับให้บิลที่ชื่อหาย
 *
 * invoices.tenant_id เป็น "on delete set null" — ลบผู้เช่าแล้วเพิ่มใหม่ บิลเดิมจะไม่มีชื่อ
 * และผู้เช่าจะไม่เห็นบิลใน LINE
 *
 * ผูกเฉพาะเมื่อสัญญาเริ่มไม่ช้ากว่าวันที่ออกบิล กันบิลของผู้เช่าเก่าไปโผล่ที่ผู้เช่าใหม่
 */
export function relinkTenant(
  inv: { tenant_id: string | null; issue_date: string },
  contract: { id: string; tenant_id: string; start_date: string }
): { tenant_id: string; contract_id: string } | null {
  if (inv.tenant_id) return null;
  if (contract.start_date > inv.issue_date) return null;
  return { tenant_id: contract.tenant_id, contract_id: contract.id };
}
