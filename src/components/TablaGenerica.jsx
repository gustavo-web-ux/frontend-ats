// src/components/ui/TablaGenerica.jsx
import './TablaGenerica.css';

export default function TablaGenerica({ columnas, datos, paginacion, extraHeader }) {
    const { page, totalPages, onPageChange } = paginacion || {};

    return (
        <div className="tabla-container">
            {/* Encabezado adicional opcional */}
            {extraHeader && (
                <div className="tabla-header-extra" style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    {extraHeader}
                </div>
            )}

            <table className="tabla-generica">
                <thead>
                    <tr>
                        {columnas.map((col) => (
                            <th key={col.accessor}>{col.header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {datos.length === 0 ? (
                        <tr>
                            <td colSpan={columnas.length}>No hay datos para mostrar</td>
                        </tr>
                    ) : (
                        datos.map((fila, index) => (
                            <tr key={index}>
                                {columnas.map((col) => (
                                    <td key={col.accessor} data-label={col.header}>
                                        {col.render ? col.render(fila) : fila[col.accessor]}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            {paginacion && totalPages > 0 && (
                <div className="paginacion">
                    <button onClick={() => onPageChange(page - 1)} disabled={page === 1}>
                        ⬅ Anterior
                    </button>

                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => onPageChange(i + 1)}
                            className={page === i + 1 ? 'activo' : ''}
                        >
                            {i + 1}
                        </button>
                    ))}

                    <button onClick={() => onPageChange(page + 1)} disabled={page === totalPages}>
                        Siguiente ➡
                    </button>
                </div>
            )}
        </div>
    );
}
