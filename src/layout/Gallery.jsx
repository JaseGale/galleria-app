import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Box from "../components/Box";
import Text from "../components/Text";
import { imagesAndInfo } from "../data/galleryData";

function Gallery() {
  // Hook de navegación para dirigir al usuario al detalle de cada obra.
  const navigate = useNavigate();

  // Función utilitaria que detecta el modo de layout actual
  // según breakpoints definidos para mobile, tablet y desktop.
  const getMode = () => {
    if (window.matchMedia("(max-width: 375px)").matches) return "mobile";
    if (window.matchMedia("(max-width: 768px)").matches) return "tablet";
    return "desktop";
  };

  // Estado que guarda el modo de layout activo.
  // Se inicializa dinámicamente para que la galería arranque
  // con la cantidad correcta de columnas según el viewport actual.
  const [columnsMode, setColumnsMode] = useState(getMode);

  useEffect(() => {
    // Media queries observables para detectar cambios de layout
    // sin necesidad de recargar la página.
    const mobileMedia = window.matchMedia("(max-width: 375px)");
    const tabletMedia = window.matchMedia("(max-width: 768px)");

    // Función central que sincroniza el estado del layout
    // con el tamaño actual del viewport.
    const updateMode = () => {
      if (mobileMedia.matches) {
        setColumnsMode("mobile");
      } else if (tabletMedia.matches) {
        setColumnsMode("tablet");
      } else {
        setColumnsMode("desktop");
      }
    };

    // Sincronización inicial al montar el componente.
    updateMode();

    // Escucha cambios reales en las media queries
    // para actualizar el layout en tiempo real.
    mobileMedia.addEventListener("change", updateMode);
    tabletMedia.addEventListener("change", updateMode);

    // Limpieza de listeners para evitar fugas de memoria
    // cuando el componente se desmonta.
    return () => {
      mobileMedia.removeEventListener("change", updateMode);
      tabletMedia.removeEventListener("change", updateMode);
    };
  }, []);

  // Distribución editorial para desktop:
  // 4 columnas manualmente curadas con alturas exactas
  // para lograr un cierre visual perfectamente alineado.
  const desktopColumns = [
    {
      items: imagesAndInfo.slice(0, 4),
      heights: [250, 340, 420, 260],
    },
    {
      items: imagesAndInfo.slice(4, 8),
      heights: [400, 280, 260, 330],
    },
    {
      items: imagesAndInfo.slice(8, 11),
      heights: [285, 500, 525],
    },
    {
      items: imagesAndInfo.slice(11, 15),
      heights: [250, 250, 430, 340],
    },
  ];

  // Distribución responsive para tablet:
  // se reorganizan las obras en 2 columnas balanceadas
  // manteniendo las alturas originales de cada imagen.
  const tabletColumns = [
    {
      items: [
        ...imagesAndInfo.slice(0, 4),
        ...imagesAndInfo.slice(8, 11),
      ],
      heights: [250, 340, 420, 260, 285, 500, 525],
    },
    {
      items: [
        ...imagesAndInfo.slice(4, 8),
        ...imagesAndInfo.slice(11, 15),
      ],
      heights: [400, 280, 260, 330, 250, 250, 430, 340],
    },
  ];

  // Distribución mobile:
  // toda la galería se transforma en una sola columna
  // conservando el mismo lenguaje visual y las mismas alturas.
  const mobileColumns = [
    {
      items: imagesAndInfo,
      heights: [
        250, 340, 420, 260,
        400, 280, 260, 330,
        285, 500, 525,
        250, 250, 430, 340,
      ],
    },
  ];

  // Selección del set de columnas a renderizar
  // según el modo de layout detectado en tiempo real.
  let columns;

  if (columnsMode === "mobile") columns = mobileColumns;
  else if (columnsMode === "tablet") columns = tabletColumns;
  else columns = desktopColumns;

  // Función reutilizable encargada de renderizar cada columna.
  // Asocia cada obra con una altura específica para mantener
  // un layout editorial controlado y consistente.
  const renderColumn = (items, columnHeights) =>
    items.map((image, index) => (
      <Box
        as="article"
        key={image.id}
        className="card"
        style={{ height: `${columnHeights[index]}px` }}
        onClick={() => navigate(`/art-details/${image.id}`)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          // Accesibilidad por teclado:
          // permite activar la navegación usando Enter o Space.
          if (e.key === "Enter" || e.key === " ") {
            navigate(`/art-details/${image.id}`);
          }
        }}
      >
        {/* Capa estructural para overlays y efectos visuales */}
        <Box className="overlay-2">
          <Box className="overlay">
            <Box className="art-info">
              <Text as="h4">{image.name}</Text>
              <Text as="h5">{image.artistname}</Text>
            </Box>
          </Box>
        </Box>

        {/* Imagen principal de la obra */}
        <img
          src={image.url}
          alt={`Imagen de la obra ${image.name}`}
        />
      </Box>
    ));

  return (
    <Box as="main">
      {/* Contenedor general de la galería */}
      <Box as="section" className="gallery">
        {/* Render dinámico de columnas según el breakpoint activo */}
        {columns.map((col, index) => (
          <Box className="column" key={index}>
            {renderColumn(col.items, col.heights)}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default Gallery