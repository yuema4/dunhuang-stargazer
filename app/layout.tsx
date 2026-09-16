import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'敦煌寻星记 · 五宿初识',description:'从北斗走向角、心、参、昴、虚五宿，完成七段辨星旅程，在敦煌星图中寻找熟悉的星光。'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="zh-CN"><body>{children}</body></html>}
