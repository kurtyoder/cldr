export async function decryptALargerPdfMaybe(
    base64Key: string,
    buffer: ArrayBuffer
): Promise<Uint8Array> {

    const encrypted = new Uint8Array(buffer);

    // Extract IV and ciphertext
    const iv = encrypted.slice(0, 16);
    const ciphertext = encrypted.slice(16);

    // Decode base64 key
    const keyBytes = Uint8Array.from(atob(base64Key), c => c.charCodeAt(0));

    // Import AES key
    const cryptoKey = await crypto.subtle.importKey(
        "raw",
        keyBytes,
        { name: "AES-CBC" },
        false,
        ["decrypt"]
    );

    // Decrypt
    const plaintextBuffer = await crypto.subtle.decrypt(
        { name: "AES-CBC", iv },
        cryptoKey,
        ciphertext
    );

    return new Uint8Array(plaintextBuffer);
}
