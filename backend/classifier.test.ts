import { test } from "node:test";
import assert from "node:assert/strict";
import { analyzeMessage } from "./classifier.ts";

const cases = [
    ["My delivery is blocked in transit", "Delivery", "MEDIUM"],
    ["My account is locked.", "Account Access", "HIGH"],
    ["The parcel has been blocked.", "General Support", "LOW"],
    ["My account is unlocked now.", "General Support", "LOW"],
    ["We use passwordless authentication.", "General Support", "LOW"],
    ["I have forgotten my password.", "Account Access", "HIGH"],
    ["I cannot login after changing my password.", "Account Access", "HIGH"],
    ["I cannot log in.", "Account Access", "HIGH"],
    ["I can't log in.", "Account Access", "HIGH"],
    ["I am unable to log in.", "Account Access", "HIGH"],
    ["I CANNOT   LOGIN.", "Account Access", "HIGH"],
    ["I need a refund.", "Billing / Refund", "MEDIUM"],
    ["Where are my refunds?", "Billing / Refund", "MEDIUM"],
    ["I want my money back.", "Billing / Refund", "MEDIUM"],
    ["The documentation says nonrefundable.", "General Support", "LOW"],
    ["My shipping is delayed.", "Delivery", "MEDIUM"],
    ["Both deliveries are late.", "Delivery", "MEDIUM"],
    ["Where is my shipment?", "Delivery", "MEDIUM"],
    ["I need help with something.", "General Support", "LOW"],
    ["My account is locked and I need a refund.", "Account Access", "HIGH"]
];

for (const [message, category, priority] of cases) {
    test(message, () => {
        const result = analyzeMessage(message);
        assert.equal(result.category, category);
        assert.equal(result.priority, priority);
        assert.equal(result.summary, message);
        assert.ok(result.suggestedAction.length > 0);
    });
}
