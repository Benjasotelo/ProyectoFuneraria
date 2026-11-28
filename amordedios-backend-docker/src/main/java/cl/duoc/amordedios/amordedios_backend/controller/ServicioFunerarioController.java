package cl.duoc.amordedios.amordedios_backend.controller;

import cl.duoc.amordedios.amordedios_backend.model.ServicioFunerario;
import cl.duoc.amordedios.amordedios_backend.repository.ServicioFunerarioRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/servicios")
@CrossOrigin(origins = "*")
public class ServicioFunerarioController {

    private final ServicioFunerarioRepository repository;

    public ServicioFunerarioController(ServicioFunerarioRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<ServicioFunerario> getAllServicios() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ServicioFunerario> getServicioById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ServicioFunerario createServicio(@RequestBody ServicioFunerario servicio) {
        return repository.save(servicio);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ServicioFunerario> updateServicio(@PathVariable Long id, @RequestBody ServicioFunerario servicioDetails) {
        return repository.findById(id).map(servicio -> {
            servicio.setTitulo(servicioDetails.getTitulo());
            servicio.setDescripcion(servicioDetails.getDescripcion());
            servicio.setPrecio(servicioDetails.getPrecio());
            servicio.setCategoria(servicioDetails.getCategoria());
            return ResponseEntity.ok(repository.save(servicio));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteServicio(@PathVariable Long id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}