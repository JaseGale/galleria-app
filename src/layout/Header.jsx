import React from "react";
import Box from "../components/Box";
import Text from "../components/Text";
import { NavLink, useLocation, useNavigate, matchPath } from "react-router-dom";
import { imagesAndInfo } from "../data/galleryData";
import logo from "../imgs/shared/logo.svg";
import SlideShowButton from "../components/SlideShowButton";

function Header() {
  // Hook de navegación para cambiar de ruta de forma programática
  // según el contexto actual del usuario dentro de la aplicación.
  const navigate = useNavigate();

  // Hook que expone la ruta activa.
  // Se utiliza para detectar si el usuario está dentro de una vista de detalle.
  const { pathname } = useLocation();

  // Booleano que determina si la ruta actual pertenece
  // al flujo de detalle de obra (/art-details/:id).
  const inArtDetails = !!matchPath("/art-details/*", pathname);

  // Obtiene el id de la primera obra disponible.
  // Esto permite iniciar el slideshow desde el primer elemento de la galería.
  const firstId = imagesAndInfo?.[0]?.id;

  // Handler principal del botón de slideshow.
  // Si el usuario ya está en detalle, vuelve al inicio.
  // Si está en la galería, navega a la primera obra para comenzar la secuencia.
  const handleToggle = () => {
    if (inArtDetails) {
      navigate("/");
      return;
    }

    if (firstId == null) return;

    navigate(`/art-details/${firstId}`);
  };

  return (
    <Box className="header-container">
      {/* Header principal de la aplicación */}
      <Box as="header">
        {/* Logo principal con navegación declarativa hacia la home */}
        <NavLink to="/">
          <Text as="h1">
            <img src={logo} alt="Galleria" />
          </Text>
        </NavLink>

        {/* Botón reutilizable que adapta su comportamiento
            según el contexto de navegación actual */}
        <SlideShowButton
          inArtDetails={inArtDetails}
          firstId={firstId}
          onToggle={handleToggle}
        />
      </Box>
    </Box>
  );
}

export default Header;