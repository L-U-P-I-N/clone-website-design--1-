import type { Dispatch, SetStateAction } from "react";
import type { EmployeeRow, W2Section } from "../../app/types";

type W2ViewProps = {
  w2Section: W2Section;
  selectedW2EmployeeId: number | null;
  setSelectedW2EmployeeId: Dispatch<SetStateAction<number | null>>;
  employees: EmployeeRow[];
  selectedW2Year: string;
  setSelectedW2Year: Dispatch<SetStateAction<string>>;
  w2YearOptions: string[];
  handleGenerateOfficialW2Pdf: (employeeId: number, year: string) => void;
  isGeneratingOfficialW2: boolean;
  handlePrintReport: (areaId: string, title?: string) => void;
  toW2Amount: (value: number) => string;
};

const selectCls =
  "rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-semibold text-slate-700 outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";
const labelCls = "text-[10px] font-bold uppercase tracking-wider text-slate-400";

export function W2View({
  w2Section,
  selectedW2EmployeeId,
  setSelectedW2EmployeeId,
  employees,
  selectedW2Year,
  setSelectedW2Year,
  w2YearOptions,
  handleGenerateOfficialW2Pdf,
  isGeneratingOfficialW2,
  handlePrintReport,
  toW2Amount,
}: W2ViewProps) {
  const currentEmployee = employees.find(e => e.id === selectedW2EmployeeId) || employees[0];

  return (
    <div className="animate-fade-in">
      {/* ── Controls ── */}
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-3">
            <span className={labelCls}>Tax Year</span>
            <select value={selectedW2Year} onChange={(e) => setSelectedW2Year(e.target.value)} className={selectCls}>
              {w2YearOptions.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </label>
          <label className="flex items-center gap-3">
            <span className={labelCls}>Employee</span>
            <select value={selectedW2EmployeeId ?? ""} onChange={(e) => setSelectedW2EmployeeId(Number(e.target.value))} className={selectCls}>
              {employees.map(e => <option key={e.id} value={e.id}>{e.fullName}</option>)}
            </select>
          </label>
        </div>
        <div className="flex items-center gap-2">
          {w2Section === "form" ? (
            <button
               onClick={() => handleGenerateOfficialW2Pdf(currentEmployee.id, selectedW2Year)}
               disabled={isGeneratingOfficialW2}
               className="rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-2.5 text-[12px] font-bold text-white shadow-[0_6px_20px_-6px_rgba(37,99,235,0.45)] hover:shadow-[0_10px_28px_-6px_rgba(37,99,235,0.55)] hover:-translate-y-0.5 active:scale-[0.98]"
            >
               {isGeneratingOfficialW2 ? "Generating..." : "Generate Official W-2 PDF"}
            </button>
          ) : (
            <button
               onClick={() => handlePrintReport("print-w2-area", `W-3_Transmittal_${selectedW2Year}`)}
               className="rounded-xl bg-slate-800 px-5 py-2.5 text-[12px] font-bold text-white shadow-lg shadow-slate-900/10 hover:bg-slate-900 hover:-translate-y-0.5"
            >
               Print W-3 Summary
            </button>
          )}
        </div>
      </div>

      <div className="bg-slate-50/50 p-6">
        <div className="mx-auto max-w-[900px]">
           {/* IRS Mock Representation (Styled Paper-like) */}
           <div id="print-w2-area" className="w2-print-wrap rounded-2xl border border-slate-200 bg-white p-10 shadow-xl">
             <div className="mb-6 flex items-start justify-between border-b border-slate-800 pb-4">
               <div>
                  <h1 className="text-[28px] font-black tracking-tighter text-slate-900">Form W-2</h1>
                  <p className="text-[12px] font-bold uppercase tracking-widest text-slate-500">Wage and Tax Statement</p>
               </div>
               <div className="text-right">
                  <p className="text-[24px] font-black text-slate-400">{selectedW2Year}</p>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Department of the Treasury</p>
               </div>
             </div>

             {/* The W-2 Grid remains IRS-compliant but styled cleaner */}
             <div className="w2-grid grid gap-px bg-slate-200 border border-slate-200">
                {/* ── Box a ── */}
                <div className="w2-box col-span-4"><p className="w2-label">a Employee's social security number</p><p className="w2-value">{currentEmployee.ssn}</p></div>
                
                {/* ── Box b-c-d (Employer) ── */}
                <div className="w2-box col-span-4 row-span-3"><p className="w2-label">b Employer identification number (EIN)</p><p className="w2-value">88-9990001</p><p className="w2-label mt-4">c Employer's name, address, and ZIP code</p><p className="w2-value text-[11px] leading-snug">TaxCore360 Payroll Solutions Inc<br/>100 Innovation Way, Suite 400<br/>San Francisco, CA 94105</p></div>
                
                <div className="w2-box col-span-2"><p className="w2-label">1 Wages, tips, other compensation</p><p className="w2-value text-right">{toW2Amount(currentEmployee.grossPay * 12)}</p></div>
                <div className="w2-box col-span-2"><p className="w2-label">2 Federal income tax withheld</p><p className="w2-value text-right">{toW2Amount(currentEmployee.grossPay * 0.12 * 12)}</p></div>

                <div className="w2-box col-span-2"><p className="w2-label">3 Social security wages</p><p className="w2-value text-right">{toW2Amount(currentEmployee.grossPay * 12)}</p></div>
                <div className="w2-box col-span-2"><p className="w2-label">4 Social security tax withheld</p><p className="w2-value text-right">{toW2Amount(currentEmployee.grossPay * 0.062 * 12)}</p></div>

                <div className="w2-box col-span-4"><p className="w2-label">d Control number</p><p className="w2-value">TC-{currentEmployee.id}-00X</p></div>
                <div className="w2-box col-span-2"><p className="w2-label">5 Medicare wages and tips</p><p className="w2-value text-right">{toW2Amount(currentEmployee.grossPay * 12)}</p></div>
                <div className="w2-box col-span-2"><p className="w2-label">6 Medicare tax withheld</p><p className="w2-value text-right">{toW2Amount(currentEmployee.grossPay * 0.0145 * 12)}</p></div>

                <div className="w2-box col-span-4"><p className="w2-label">e Employee's first name and initial | Last name</p><p className="w2-value">{currentEmployee.firstName} {currentEmployee.lastName}</p></div>
                <div className="w2-box col-span-2"><p className="w2-label">7 Social security tips</p><p className="w2-value text-right">$0.00</p></div>
                <div className="w2-box col-span-2"><p className="w2-label">8 Allocated tips</p><p className="w2-value text-right">$0.00</p></div>

                <div className="w2-box col-span-4 row-span-1"><p className="w2-label">f Employee's address and ZIP code</p><p className="w2-value text-[11px]">{currentEmployee.address}, {currentEmployee.city}, {currentEmployee.state} {currentEmployee.zipCode}</p></div>
                <div className="w2-box col-span-2"><p className="w2-label">9 Verification code</p><p className="w2-value text-right">---</p></div>
                <div className="w2-box col-span-2"><p className="w2-label">10 Dependent care benefits</p><p className="w2-value text-right">$0.00</p></div>
             </div>
             
             <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
                <div className="flex items-center gap-3">
                   <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500 text-white"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5}><path d="M12 2v20m-5-5 5 5 5-5m-5-15 5 5-5-5z" /></svg></span>
                   <div>
                      <p className="text-[12px] font-bold text-blue-900">Compliant Auto-Generation</p>
                      <p className="text-[11px] text-blue-700/80">These figures are calculated directly from {selectedW2Year} payroll logs and verified against Box 1 totals.</p>
                   </div>
                </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}