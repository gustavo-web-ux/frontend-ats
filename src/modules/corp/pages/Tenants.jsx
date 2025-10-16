// src/pages/Tenants.jsx
import { useEffect, useState } from 'react';
import { fetchTenants, fetchTenantById } from '../../../services/tenantService';
import TablaGenerica from '../../../components/TablaGenerica';
import CrearTenantForm from '../components/CrearTenantForm';
import '../../styles/tenants.css'; // opcional si querés estilos para el modal
import { toast } from 'react-toastify';

export default function Tenants() {
    const [tenants, setTenants] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [tenantSeleccionado, setTenantSeleccionado] = useState(null);
    const [loading, setLoading] = useState(true);
    const [modalAbierto, setModalAbierto] = useState(false);

    const abrirModal = () => setModalAbierto(true);
    const cerrarModal = () => {
        setModalAbierto(false);
        setTenantSeleccionado(null);
    };

    const cargarTenants = async (pagina = 1) => {
        try {
            setLoading(true);
            const res = await fetchTenants({ page: pagina, limit: 10 });
            setTenants(res.data);
            setPage(res.page);
            setTotalPages(res.totalPages);
        } catch (error) {
            toast.error('Error cargando tenants');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        cargarTenants(page);
    }, [page]);

    // ✅ Cerrar modal con tecla Escape
    useEffect(() => {
        const manejarEscape = (e) => {
            if (e.key === 'Escape') {
                cerrarModal();
            }
        };

        if (modalAbierto) {
            document.addEventListener('keydown', manejarEscape);
        }

        return () => {
            document.removeEventListener('keydown', manejarEscape);
        };
    }, [modalAbierto]);

    const columnas = [
        { header: 'Nombre', accessor: 'name' },
        { header: 'Slug', accessor: 'slug' },
        { header: 'Estado', accessor: 'status' },
        {
            header: 'Acciones',
            accessor: 'acciones',
            render: (row) => (
                <div className="acciones-botones">
                    <button
                        className="btn-editar"
                        onClick={async () => {
                            try {
                                const data = await fetchTenantById(row.id);
                                setTenantSeleccionado(data);
                                abrirModal();
                            } catch (err) {
                                toast.error('No se pudo cargar el tenant');
                            }
                        }}
                    >
                        Editar
                    </button>
                    {/* <button className="btn-eliminar" onClick={() => console.log('Eliminar', row)}>
                        Eliminar
                    </button> */}
                </div>
            ),
        }

    ];

    return (
        <div>
            <h2 style={{ textAlign: 'center', marginBottom: '15px' }}>Empresas / Tenants</h2>
            {loading ? (
                <p>Cargando...</p>
            ) : (
                <TablaGenerica
                    columnas={columnas}
                    datos={tenants}
                    extraHeader={
                        <button className="boton-crear" onClick={abrirModal}>
                            + Crear Tenant
                        </button>
                    }
                    paginacion={{
                        page,
                        totalPages,
                        onPageChange: (nuevaPagina) => {
                            if (nuevaPagina >= 1 && nuevaPagina <= totalPages) {
                                setPage(nuevaPagina);
                            }
                        },
                    }}
                />
            )}

            {modalAbierto && (
                <div className="modal-overlay">
                    <div className="modal-contenido">
                        <button
                            onClick={cerrarModal}
                            style={{
                                position: 'absolute',
                                top: '10px',
                                right: '10px',
                                border: 'none',
                                background: 'transparent',
                                fontSize: '20px',
                                cursor: 'pointer'
                            }}
                            aria-label="Cerrar"
                        >
                            ×
                        </button>

                        <CrearTenantForm
                            initialData={tenantSeleccionado}
                            onSuccess={() => {
                                cerrarModal();
                                setTenantSeleccionado(null); // limpiar estado al cerrar
                                cargarTenants(1); // refresca la tabla
                            }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}

