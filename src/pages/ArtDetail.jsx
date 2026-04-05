import React, { useState } from "react";
import Box from "../components/Box";
import { imagesAndInfo } from "../data/galleryData";
import ViewImageButton from "../components/ViewImageButton";
import Text from "../components/Text";
import ControlButtons from "../components/ControlButtons";
import Header from "../layout/Header";
import { Link, useParams, useNavigate } from "react-router-dom";
import ImageModal from "../components/ImageModal";

function ArtDetail() {
  // Estado local encargado de controlar la apertura y cierre
  // del modal que muestra la imagen en tamaño ampliado.
  const [isModalOpen, setisModalOpen] = useState(false);

  // Hook que obtiene el parámetro dinámico de la URL.
  // En este caso, permite identificar qué obra debe mostrarse.
  const { id } = useParams();

  // Hook de navegación para cambiar programáticamente
  // entre las distintas vistas de detalle.
  const navigate = useNavigate();

  // Búsqueda del índice actual dentro de la colección,
  // comparando el id de la URL con el id de cada obra.
  const currentIndex = imagesAndInfo.findIndex(
    (img) => String(img.id) === String(id)
  );

  // Fallback defensivo:
  // si el id no existe en la colección, se renderiza un mensaje seguro.
  if (currentIndex === -1) return <Text as="p">No se encontró la obra.</Text>;

  // Obra actualmente activa, derivada directamente del índice encontrado.
  const art = imagesAndInfo[currentIndex];

  // Flags de límite para controlar si el usuario está
  // en la primera o en la última obra del recorrido.
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === imagesAndInfo.length - 1;

  // Cálculo del progreso visual de navegación.
  // Se transforma la posición actual en un porcentaje
  // para alimentar la barra inferior de progreso.
  const progress = ((currentIndex + 1) / imagesAndInfo.length) * 100;

  // Función reutilizable que navega a una obra por índice.
  // Incluye normalización modular para asegurar un índice válido
  // incluso si se llegara a usar con valores fuera de rango.
  const goToIndex = (index) => {
    const safeIndex = (index + imagesAndInfo.length) % imagesAndInfo.length;
    const nextId = imagesAndInfo[safeIndex].id;
    navigate(`/art-details/${nextId}`);
  };

  // Handler para avanzar a la siguiente obra.
  // Si ya se está en el último elemento, la navegación se bloquea.
  const handleNext = () => {
    if (isLast) return;
    goToIndex(currentIndex + 1);
  };

  // Handler para retroceder a la obra anterior.
  // Si ya se está en el primer elemento, la navegación se bloquea.
  const handlePrev = () => {
    if (isFirst) return;
    goToIndex(currentIndex - 1);
  };

  return (
    <>
      {/* Header global reutilizado dentro de la vista de detalle */}
      <Header />

      {/* Contenedor principal de la página de detalle */}
      <Box id="detail-container">
        {/* Bloque superior: imagen principal + información resumida del artista */}
        <Box id="image-and-info-container">
          <Box id="image-container">
            {/* Placeholder de Link disponible por si luego se desea
                agregar navegación o interacción adicional sobre la imagen */}
            <Link></Link>

            {/* Imagen principal de la obra actualmente seleccionada */}
            <img id="art" src={art.url} alt={`Imagen de la obra ${art.name}`} />

            {/* Botón que abre el modal con la versión ampliada de la imagen */}
            <ViewImageButton onClick={() => setisModalOpen(true)} />
          </Box>

          {/* Contenedor del retrato o imagen relacionada al artista */}
          <Box id="info-container">
            <Box id="artist-container">
              <img src={art.artist} alt="" />
            </Box>
          </Box>

          {/* Título y autor de la obra */}
          <Box id="info">
            <Text as="h4">{art.name}</Text>
            <Text as="h5">{art.artistname}</Text>
          </Box>

          {/* Espacio reservado para futuras extensiones de layout */}
          <Box></Box>
        </Box>

        {/* Bloque inferior: año + descripción + enlace externo */}
        <Box id="description-container">
          <Box id="year-container">
            <Text as="h6">{art.year}</Text>
          </Box>

          <Box id="description">
            <Text as="p">{art.description}</Text>

            {/* Fuente externa asociada a la obra */}
            <a href={art.source} target="_blank" rel="noopener noreferrer">
              GO TO SOURCE
            </a>
          </Box>
        </Box>
      </Box>

      {/* Barra visual de progreso del slideshow */}
      <Box id="progress-track">
        <Box
          id="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </Box>

      {/* Barra inferior de navegación y estado actual */}
      <Box id="control-bar-container">
        <Box id="display-control-bar">
          {/* Resumen de la obra actual */}
          <Box id="display">
            <Text as="strong">{art.name}</Text>
            <Text as="span">{art.artistname}</Text>
          </Box>

          {/* Botones de navegación anterior / siguiente */}
          <Box id="control">
            <ControlButtons
              onPrev={handlePrev}
              onNext={handleNext}
              disablePrev={isFirst}
              disableNext={isLast}
            />
          </Box>
        </Box>
      </Box>

      {/* Modal desacoplado para visualización ampliada de la imagen */}
      <ImageModal
        isOpen={isModalOpen}
        onClose={() => setisModalOpen(false)}
        image={art.url}
        title={art.name}
      />
    </>
  );
}

export default ArtDetail;