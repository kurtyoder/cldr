interface Props extends React.HTMLProps<HTMLParagraphElement> {
    
}
export function Paragraph(p: Props) {
   return <p className="text-gray-500 dark:text-gray-400" {...p}/>
}