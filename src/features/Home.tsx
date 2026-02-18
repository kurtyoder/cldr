import {ResourceEntry} from "@/app/components/ResourceEntry.tsx";

export function Home() {
    
    const books = [
        {
            title: 'Basic Text Document', 
            description: 'A simple one-page document with basic text formatting. Perfect for testing PDF readers and basic PDF handling.',
            id: 'basic-text'
        },
        {
            title: 'Multi-Page Report', 
            description: 'A multi-page report with text, images, and tables. Ideal for testing pagination and complex layout rendering.',
            id: 'sample-report'
        },
        {
            title: 'Sample PDF with Images', 
            description: 'Document with high-resolution images. Great for testing image extraction and PDF optimization techniques.',
            id: 'image-doc'
        },
        {
            title: 'Large Document', 
            description: 'A large, content-rich document. Ideal for testing PDF loading times and memory handling.',
            id: 'large-doc'
        },
        {
            title: 'PDF Example for Developers',
            description: 'A specially crafted PDF showcasing various PDF features. Ideal for developers learning PDF manipulation.',
            id: 'dev-example'
        },
        {
            title: 'Warranty',
            description: 'We are trying to reach you about your car\'s extended warranty!',
            id: 'warranty'
        },
    ]
    
    
    return (
        <div className={'pt-16 md:pt-24 lg:pt-32 flex flex-wrap justify-start gap-8'}>
            {
                books.map(book => (
                    <ResourceEntry key={book.id} title={book.title} description={book.description} id={book.id}/>
                ))
            }
            
        </div>
    )
}