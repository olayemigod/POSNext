import { roundCurrency } from "./currency";

function isAmount(value) {
	return (typeof value === "number" || typeof value === "string")
		&& String(value).trim() !== "" && Number.isFinite(Number(value));
}

export function isCountedPayment(payment) {
	return payment?._touched === true
		&& isAmount(payment.closing_amount)
		&& Number(payment.closing_amount) >= 0
		&& isAmount(payment.expected_amount);
}

export function summarizeReconciliation(payments) {
	const complete = payments.length > 0 && payments.every(isCountedPayment);
	let overage = 0;
	let shortage = 0;
	for (const payment of payments.filter(isCountedPayment)) {
		const difference = roundCurrency(Number(payment.closing_amount) - Number(payment.expected_amount));
		if (difference > 0) overage += difference;
		if (difference < 0) shortage -= difference;
	}
	overage = roundCurrency(overage);
	shortage = roundCurrency(shortage);
	const absolute = roundCurrency(overage + shortage);
	return {
		complete,
		balanced: complete && absolute === 0,
		net: roundCurrency(overage - shortage),
		overage,
		shortage,
		absolute,
	};
}
