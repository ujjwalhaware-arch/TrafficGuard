let reportCounter = 142;
export function generateTrackingId() {
    reportCounter++;
    return `NGP-2024-${String(reportCounter).padStart(5, '0')}`;
}
