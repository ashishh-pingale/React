import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AppRoutes from './routes/AppRoutes.jsx'
import { Provider } from 'react-redux'
import { Store } from './app/Store.jsx'
import { ToastContainer, toast } from 'react-toastify';
import {
    useQuery,
    useMutation,
    useQueryClient,
    QueryClient,
    QueryClientProvider,
} from '@tanstack/react-query'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
    <QueryClientProvider client={queryClient}>
        <Provider store={Store}>
            <AppRoutes />
            <ToastContainer />
        </Provider>
    </QueryClientProvider>
)
