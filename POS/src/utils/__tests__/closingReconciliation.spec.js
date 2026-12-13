// @vitest-environment node
import { describe, expect, it } from "vitest";
import { summarizeReconciliation, isCountedPayment } from "../closingReconciliation";

const payment = (expected_amount, closing_amount, _touched = true) => ({
	expected_amount, closing_amount, _touched,
});

describe("closing reconciliation", () => {
	it("does not mark offsetting differences balanced", () => {
		expect(summarizeReconciliation([payment(10000, 10500), payment(5000, 4500)])).toEqual({
			complete: true, balanced: false, net: 0, overage: 500, shortage: 500, absolute: 1000,
		});
	});
	it("requires explicit counts, including zero", () => {
		expect(isCountedPayment(payment(0, 0, false))).toBe(false);
		expect(isCountedPayment(payment(0, ""))).toBe(false);
		expect(isCountedPayment(payment(0, 0))).toBe(true);
		expect(summarizeReconciliation([payment(0, 0, false)]).balanced).toBe(false);
		expect(summarizeReconciliation([payment(0, 0)]).balanced).toBe(true);
		expect(summarizeReconciliation([]).balanced).toBe(false);
	});
	it("preserves signed net and applies currency rounding", () => {
		expect(summarizeReconciliation([payment(100, 95)]).net).toBe(-5);
		expect(summarizeReconciliation([payment(0.3, 0.1 + 0.2)]).balanced).toBe(true);
	});
});
