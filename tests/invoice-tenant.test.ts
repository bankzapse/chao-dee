import { describe, it, expect } from "vitest";
import { relinkTenant } from "@/lib/invoice-tenant";

const contract = { id: "c1", tenant_id: "t-new", start_date: "2026-12-19" };

describe("relinkTenant", () => {
  it("ผูกผู้เช่ากลับเมื่อบิลไม่มีชื่อและสัญญาเริ่มก่อนออกบิล", () => {
    expect(relinkTenant({ tenant_id: null, issue_date: "2026-12-26" }, contract)).toEqual({
      tenant_id: "t-new",
      contract_id: "c1",
    });
  });
  it("สัญญาเริ่มวันเดียวกับวันออกบิล ถือว่าผูกได้", () => {
    expect(relinkTenant({ tenant_id: null, issue_date: "2026-12-19" }, contract)).not.toBeNull();
  });
  it("ไม่ทับผู้เช่าที่ผูกอยู่แล้ว", () => {
    expect(relinkTenant({ tenant_id: "t-old", issue_date: "2026-12-26" }, contract)).toBeNull();
  });
  it("ไม่โยนบิลเก่าให้ผู้เช่าที่ย้ายเข้ามาทีหลัง", () => {
    expect(relinkTenant({ tenant_id: null, issue_date: "2026-12-01" }, contract)).toBeNull();
  });
});
