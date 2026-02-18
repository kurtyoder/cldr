import {Document, Page} from 'react-pdf';
import {useEffect, useRef, useState} from 'react';
import {Button, ButtonGroup, Label, TextInput} from "flowbite-react";
import {Paragraph} from "@/app/components/Paragraph.tsx";
import {decryptALargerPdfMaybe} from "@/helpers/decryption.tsx";
import {disableShortcuts} from "@/helpers/disableShortcuts.ts";
import {pdfjs} from 'react-pdf';

pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.js';

export default function PdfViewer({url, id}: { url: string, id: string }) {
    const [numPages, setNumPages] = useState<number>(0);
    // const [page, setPage] = useState(1);
    const [scale, setScale] = useState(1);
    const [pagesText, setPagesText] = useState<string[]>([]);
    // const [searchTerm, setSearchTerm] = useState("");
    // const [matchedPages, setMatchedPages] = useState<number[]>([]);

    // const [pdfData, setPdfData] = useState<ArrayBuffer | null>(null);
    const pdfDataRef = useRef<Uint8Array | null>(null);
    const [pdfKey, setPdfKey] = useState<number>(0);

    const authorizePdf = async () => {
        const res = await fetch(`${url}/authorize`);
        return res.json(); // { token, key }
    };

    const fetchAndDecryptPdf = async (id: string) => {
        const {token, key} = await authorizePdf();

        const res = await fetch(`${url}/render`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({id, token})
        });

        let buffer: ArrayBuffer | null = await res.arrayBuffer();

        const blob = await decryptALargerPdfMaybe(key, buffer);

        buffer = null;


        return blob;
    };


    useEffect(() => {
        let cancelled = false;

        (async () => {
            const decrypted = await fetchAndDecryptPdf(id);
            if (cancelled) return;

            pdfDataRef.current = decrypted;
            setPdfKey(k => k + 1); // force Document remount
        })();

        return () => {
            cancelled = true;
            pdfDataRef.current = null;
        };
    }, [url, id]);

    // const fileProp = useMemo(() => {
    //     if (!pdfData) return null;
    //     return { data: pdfData }; // reference will not change unless pdfData changes
    // }, [pdfData]);

    // useEffect(() => {
    //     if (!fileProp) return;
    //
    //     extractText(fileProp).then(texts => setPagesText(texts));
    // }, [fileProp]);

    useEffect(() => {
        window.addEventListener('keydown', disableShortcuts);
        return () => window.removeEventListener('keydown', disableShortcuts);
    }, []);


    if (!pdfDataRef.current) return <Paragraph>Loading...</Paragraph>;

    return (

        <>
            <ButtonGroup className={'flex justify-center w-full mb-5'}>
                <TextInput type={'number'}/>
                <Label className={'flex align-middle'}>of {numPages}</Label>
                <Button onClick={() => setScale(s => s + 0.1)}>Zoom +</Button>
                <Button onClick={() => setScale(s => s - 0.1)}>Zoom -</Button>
            </ButtonGroup>
            <div
                onContextMenu={(e) => e.preventDefault()} // disable right-click
            >
                <Document
                    key={pdfKey}
                    file={pdfDataRef.current ? {
                        data: pdfDataRef.current, 
                    } : null}
                    onLoadSuccess={({numPages}) => setNumPages(numPages)}
                >
                    {Array.from({length: numPages}, (_, i) => (
                        <div key={`page_${i + 1}`}
                             className={'flex justify-center w-full mb-5'}>
                            <Page className={'inline-block'}
                                  pageNumber={i + 1}
                                  scale={scale}
                                  renderTextLayer={false}
                                  renderAnnotationLayer={false}
                            />
                        </div>
                    ))}
                </Document>
            </div>

        </>
    );
}