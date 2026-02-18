export function disableShortcuts(e: any) {
    if (
        (e.ctrlKey || e.metaKey) &&
        ['p', 's'].includes(e.key.toLowerCase())
    ) {
        e.preventDefault();
    }
}