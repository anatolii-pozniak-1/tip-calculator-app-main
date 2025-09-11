
export function formatToDecimal(input) {
    // Remove all non-numeric and non-dot characters
    let value = input.value.replace(/[^0-9.]/g, '');

    // Only allow the first dot
    const firstDot = value.indexOf('.');
    if (firstDot !== -1) {
        // Keep only the first dot, remove others
        value = value.substring(0, firstDot + 1) + value.substring(firstDot + 1).replace(/\./g, '');
    }
    // Prevent leading dot
    if (value.startsWith('.')) value = '0' + value;

    // Update the input value if changed
    if (input.value !== value) {
        const pos = value.length;
        input.value = value;
        input.setSelectionRange(pos, pos);
    }
    return value;
}

export function formatToInteger(input) {
    // Remove all non-numeric characters
    let value = input.value.replace(/[^0-9]/g, '');

    // Prevent leading zeros
    value = value.replace(/^0+(?!$)/, '');

    // Update the input value if changed
    if (input.value !== value) {
        const pos = value.length;
        input.value = value;
        input.setSelectionRange(pos, pos);
    }
    return parseInt(value) || 0;
}
