// src/pages/Usuarios.jsx
import React from 'react';
import { useEffect, useState } from 'react';
import { getUsersByRole, getUserById } from '../../../services/authService';
import TablaGenerica from '../../../components/TablaGenerica';
import CrearUserTenantForm from '../components/CrearUserTenantForm';
import '../../styles/tenants.css';
import { toast } from 'react-toastify';

export default function Usuarios() {
    const [users, setUsers] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [userSeleccionado, setUserSeleccionado] = useState(null);
    const [loading, setLoading] = useState(true);
    const [modalAbierto, setModalAbierto] = useState(false);

    const abrirModal = () => setModalAbierto(true);
    const cerrarModal = () => {
        setModalAbierto(false);
        setUserSeleccionado(null);
    };

    const cargarUsers = async (pagina = 1) => {
        try {
            setLoading(true);
            const res = await getUsersByRole({ page: pagina, limit: 10 });
            setUsers(res.data);
            setPage(res.page);
            setTotalPages(res.totalPages);
        } catch (error) {
            toast.error('Error cargando tenants');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        cargarUsers(page);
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
        { header: 'Nombre', accessor: 'name_usuario' },
        { header: 'Correo', accessor: 'email' },
        { header: 'Empresa', accessor: 'name_empresa' },
        { header: 'Rol', accessor: 'name_rol' },
        {
            header: 'Acciones',
            accessor: 'acciones',
            render: (row) => (
                <div className="acciones-botones">
                    <button
                        className="btn-editar"
                        onClick={async () => {
                            try {
                                const data = await getUserById(row.id);
                                setUserSeleccionado(data);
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
            <h2 style={{ textAlign: 'center', marginBottom: '15px' }}>Usuarios</h2>
            {loading ? (
                <p>Cargando...</p>
            ) : (
                <TablaGenerica
                    columnas={columnas}
                    datos={users}
                    extraHeader={
                        <button className="boton-crear" onClick={abrirModal}>
                            + Crear Usuario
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

                        <CrearUserTenantForm
                            initialData={userSeleccionado}
                            onSuccess={() => {
                                cerrarModal();
                                setUserSeleccionado(null); // limpiar estado al cerrar
                                cargarUsers(1); // refresca la tabla
                            }}
                        />
                    </div>
                </div>
            )}

        </div>
    );
}
