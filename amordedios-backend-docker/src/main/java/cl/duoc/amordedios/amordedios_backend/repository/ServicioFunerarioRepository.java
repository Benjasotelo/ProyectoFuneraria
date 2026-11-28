package cl.duoc.amordedios.amordedios_backend.repository;

import cl.duoc.amordedios.amordedios_backend.model.ServicioFunerario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ServicioFunerarioRepository extends JpaRepository<ServicioFunerario, Long> {
}