import {BrowserRouter, Route, Routes} from 'react-router-dom'
import {QueryClient , QueryClientProvider} from '@tanstack/react-query'
import MembershipForm from './pages/MembershipForm';



export function App() {
    const queryClient = new QueryClient();
return <>
<QueryClientProvider client={queryClient}>
<BrowserRouter>
    <Routes>
        <Route path="/" element={<div>Home Page</div>} />
        <Route path="/membership/form" element={<MembershipForm />} />
    </Routes>
</BrowserRouter>
</QueryClientProvider>
</>;
}

export default App;