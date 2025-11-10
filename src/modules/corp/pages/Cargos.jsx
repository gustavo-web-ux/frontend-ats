import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchCargos, fetchCargoById } from '../../../services/cargoService';
import TablaGenerica from '../../../components/TablaGenerica';
import CrearCargoForm from '../components/CrearCargoForm';
import '../../styles/tenants.css';
import { useOutletContext } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Cargos() {
    const [cargos, setCargos] = useState([]);
    const [modalAbierto, setModalAbierto] = useState(false);
    const [cargoSeleccionado, setCargoSeleccionado] = useState(null);
    const { user } = useOutletContext(); // ✅ accede al usuario actual
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    //const tenantSlug = !user.roles.includes('SUPERADMIN') ? user.tenant?.slug : undefined;
    const navigate = useNavigate();
    const tenantSlug = !user.roles.includes('SUPERADMIN') ? user.tenant?.toLowerCase() : undefined;

    const abrirModal = () => setModalAbierto(true);
    const cerrarModal = () => {
        setModalAbierto(false);
        setCargoSeleccionado(null);
    };

    console.log('🔎 tenantSlug:', tenantSlug);


    const cargarCargos = async (pagina = 1) => {
        try {
            const res = await fetchCargos({ tenant: tenantSlug, page: pagina });
            setCargos(res.data);
            setTotalPages(res.totalPages);
            setPage(res.page);
        } catch (error) {
            toast.error(error.message || 'Error al cargar cargos');
        }
    };

    useEffect(() => {
        if (user) cargarCargos(1);
    }, [user]);

    const columnas = [
        { header: 'Cargo', accessor: 'nombre' },
        { header: 'Empresa', accessor: 'tenantName' },
        {
            header: 'Acciones',
            accessor: 'acciones',
            render: (row) => (
                <div className="acciones-botones">
                    <button
                        className="btn-editar"
                        onClick={async () => {
                            try {
                                const cargo = await fetchCargoById(row.id);
                                setCargoSeleccionado(cargo);
                                abrirModal();
                            } catch (err) {
                                toast.error('Error al cargar el cargo');
                            }
                        }}
                    >
                        Editar
                    </button>
                    <button
                        className="btn-editar"
                        onClick={() => navigate(`/cargos/${row.id}/preguntas`)}
                    >
                        Preguntas
                    </button>
                </div>
            ),
        }
    ];

    return (
        <div>
            <h2 style={{ textAlign: 'center', marginBottom: '15px' }}>Cargos</h2>

            <TablaGenerica
                columnas={columnas}
                datos={cargos}
                paginacion={{
                    page,
                    totalPages,
                    onPageChange: (nuevaPagina) => cargarCargos(nuevaPagina)
                }}
                extraHeader={
                    <button className="boton-crear" onClick={abrirModal}>
                        + Crear Cargo
                    </button>
                }
            />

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

                        <CrearCargoForm
                            initialData={cargoSeleccionado}
                            onSuccess={() => {
                                cerrarModal();
                                cargarCargos();
                            }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
