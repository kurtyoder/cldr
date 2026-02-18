import { pdfjs } from 'react-pdf';
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';



pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

export async function extractText(fileProp: {data: ArrayBuffer}) {
    const loadingTask = pdfjs.getDocument(fileProp);
    const pdf = await loadingTask.promise;

    const pagesText: string[] = [];

    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();

        const pageText = textContent.items
            .map((item: any) => item.str)
            .join(" ");

        pagesText.push(pageText);
    }

    return pagesText; // array of page texts
}