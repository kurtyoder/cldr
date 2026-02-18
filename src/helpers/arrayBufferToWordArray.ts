import CryptoJS from "crypto-js";
export function arrayBufferToWordArray(ab: any) {
    var i8a = new Uint8Array(ab);
    var words = [];
    for (var i = 0; i < i8a.length; i += 4) {
        words.push(
            ((i8a[i]     || 0) << 24) |
            ((i8a[i + 1] || 0) << 16) |
            ((i8a[i + 2] || 0) << 8)  |
            (i8a[i + 3]  || 0)
        );
    }
    return CryptoJS.lib.WordArray.create(words, i8a.length);
}

export function wordArrayToUint8Array(wordArray: CryptoJS.lib.WordArray): Uint8Array {
    const u8 = new Uint8Array(wordArray.sigBytes);
    let offset = 0;
    for (let i = 0; i < wordArray.words.length; i++) {
        const word = wordArray.words[i];
        if (offset < u8.length) u8[offset++] = (word >> 24) & 0xff;
        if (offset < u8.length) u8[offset++] = (word >> 16) & 0xff;
        if (offset < u8.length) u8[offset++] = (word >> 8) & 0xff;
        if (offset < u8.length) u8[offset++] = word & 0xff;
    }
    return u8;
}

export function base64ToUint8Array(base64: string): Uint8Array {
    const binary = atob(base64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
}