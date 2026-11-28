package cl.duoc.amordedios.amordedios_backend.controller;

import cl.duoc.amordedios.amordedios_backend.dto.AuthResponse;
import cl.duoc.amordedios.amordedios_backend.dto.LoginRequest;
import cl.duoc.amordedios.amordedios_backend.dto.RegisterRequest;
import cl.duoc.amordedios.amordedios_backend.model.Rol;
import cl.duoc.amordedios.amordedios_backend.model.Usuario;
import cl.duoc.amordedios.amordedios_backend.repository.UsuarioRepository;
import cl.duoc.amordedios.amordedios_backend.security.JwtService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthController(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        if (usuarioRepository.findByEmail(request.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("Ese correo ya está registrado");
        }

        Usuario usuario = new Usuario();
        usuario.setNombre(request.getNombre());
        usuario.setEmail(request.getEmail());
        usuario.setPassword(passwordEncoder.encode(request.getPassword()));
        usuario.setRol(Rol.CLIENTE);

        usuarioRepository.save(usuario);

        String token = jwtService.generateToken(usuario.getEmail(), usuario.getRol().name());
        return ResponseEntity.ok(new AuthResponse(token, usuario.getEmail(), usuario.getRol().name()));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        Usuario usuario = usuarioRepository.findByEmail(request.getEmail()).orElse(null);

        if (usuario == null || !passwordEncoder.matches(request.getPassword(), usuario.getPassword())) {
            return ResponseEntity.status(401).body("Correo o contraseña incorrectos");
        }

        String token = jwtService.generateToken(usuario.getEmail(), usuario.getRol().name());
        return ResponseEntity.ok(new AuthResponse(token, usuario.getEmail(), usuario.getRol().name()));
    }
}