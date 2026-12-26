export function analyzeMessage(message: string) {
    const normalizedMessage = message.toLowerCase().replace(/\s+/g, " ").trim();

    if (
        /\b(?:cannot|can't|can’t|unable to) log ?in\b/.test(normalizedMessage) ||
        /\bpasswords?\b/.test(normalizedMessage) ||
        /\blocked\b/.test(normalizedMessage)
    ) {
        return {
            summary: message,
            category: "Account Access",
            priority: "HIGH",
            suggestedAction: "Verify the account and start the recovery process."
        };
    }

    if (
        /\brefund(?:s|ed|ing)?\b/.test(normalizedMessage) ||
        /\bmoney back\b/.test(normalizedMessage)
    ) {
        return {
            summary: message,
            category: "Billing / Refund",
            priority: "MEDIUM",
            suggestedAction: "Review the refund request and payment details."
        };
    }

    if (
        /\b(?:delivery|deliveries|redelivery|shipping|shipments?)\b/.test(normalizedMessage)
    ) {
        return {
            summary: message,
            category: "Delivery",
            priority: "MEDIUM",
            suggestedAction: "Check the delivery status and contact the customer."
        };
    }

    return {
        summary: message,
        category: "General Support",
        priority: "LOW",
        suggestedAction: "Review the customer request."
    };
}
