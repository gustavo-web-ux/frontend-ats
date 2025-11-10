import { useEffect, useState } from 'react';
import { obtenerVacantesPorTenant } from '../../../services/vacantesService'; // ahora te muestro este
import { useNavigate } from 'react-router-dom';
import {
    Box,
    Grid,
    Card,
    CardContent,
    Typography,
    Divider,
    Chip,
    Link,
    Stack,
    Avatar,
    Button,
    CircularProgress,
    Dialog,
    DialogTitle,
    DialogContent,
    IconButton
} from '@mui/material';

export default function VacantesCorporativas() {
    const [vacantes, setVacantes] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchData() {
            try {
                const data = await obtenerVacantesPorTenant();
                setVacantes(data);
            } catch (err) {
                console.error('Error cargando vacantes', err);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    if (loading) return <p>Cargando vacantes...</p>;

    return (
        <div className="p-6">
            <h2 style={{ textAlign: 'center', marginBottom: '15px' }}>Vacantes</h2>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {vacantes.map(v => (
                    <Card key={v.id} onClick={() => navigate(`/vacantes/${v.id}/resumen`)} className="cursor-pointer hover:shadow-lg transition">
                        <CardHeader>
                            <h3 className="text-lg font-semibold">{v.cargo?.nombre}</h3>
                            <p className="text-sm text-gray-500">{v.ubicacion}</p>
                        </CardHeader>
                        <CardContent>
                            <p>Estado: <strong>{v.estado}</strong></p>
                            <p>Tipo contrato: {v.tipoContrato || 'N/A'}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
